import { PrismaAdapter } from "@next-auth/prisma-adapter";
import { Role } from "@prisma/client";
import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import FacebookProvider from "next-auth/providers/facebook";
import GoogleProvider from "next-auth/providers/google";
import TwitterProvider from "next-auth/providers/twitter";

import { prisma } from "@/lib/prisma";
import { comparePassword } from "@/lib/security";
import { loginSchema } from "@/lib/validations/auth";

function resolveNameParts(
  profile: Record<string, unknown> | undefined,
  fallbackName?: string | null
) {
  const firstNameFromProfile =
    (typeof profile?.given_name === "string" ? profile.given_name : null) ??
    (typeof profile?.first_name === "string" ? profile.first_name : null);
  const lastNameFromProfile =
    (typeof profile?.family_name === "string" ? profile.family_name : null) ??
    (typeof profile?.last_name === "string" ? profile.last_name : null);

  if (firstNameFromProfile || lastNameFromProfile) {
    return {
      firstName: firstNameFromProfile,
      lastName: lastNameFromProfile,
    };
  }

  if (!fallbackName) {
    return {
      firstName: null,
      lastName: null,
    };
  }

  const [firstName, ...rest] = fallbackName.trim().split(/\s+/);

  return {
    firstName: firstName ?? null,
    lastName: rest.length ? rest.join(" ") : null,
  };
}

function oauthProviderConfig() {
  const providers = [];

  const googleId = process.env.AUTH_GOOGLE_ID;
  const googleSecret = process.env.AUTH_GOOGLE_SECRET;
  if (googleId && googleSecret) {
    providers.push(
      GoogleProvider({
        clientId: googleId,
        clientSecret: googleSecret,
      })
    );
  }

  const facebookId = process.env.AUTH_FACEBOOK_ID;
  const facebookSecret = process.env.AUTH_FACEBOOK_SECRET;
  if (facebookId && facebookSecret) {
    providers.push(
      FacebookProvider({
        clientId: facebookId,
        clientSecret: facebookSecret,
      })
    );
  }

  const twitterId = process.env.AUTH_TWITTER_ID;
  const twitterSecret = process.env.AUTH_TWITTER_SECRET;
  if (twitterId && twitterSecret) {
    providers.push(
      TwitterProvider({
        clientId: twitterId,
        clientSecret: twitterSecret,
        version: "2.0",
      })
    );
  }

  return providers;
}

export const authOptions: NextAuthOptions = {
  adapter: PrismaAdapter(prisma),
  session: {
    strategy: "jwt",
  },
  pages: {
    signIn: "/auth/login",
  },
  providers: [
    CredentialsProvider({
      name: "Email and password",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        const parsedCredentials = loginSchema.safeParse(credentials);
        if (!parsedCredentials.success) {
          return null;
        }

        const email = parsedCredentials.data.email;
        const password = parsedCredentials.data.password;

        const user = await prisma.user.findUnique({
          where: { email },
        });

        if (!user || !user.passwordHash) {
          return null;
        }

        if (!user.emailVerified) {
          throw new Error("EMAIL_NOT_VERIFIED");
        }

        const passwordMatches = await comparePassword(password, user.passwordHash);
        if (!passwordMatches) {
          return null;
        }

        return {
          id: user.id,
          email: user.email,
          name: user.name,
          image: user.image,
          role: user.role,
          firstName: user.firstName,
          lastName: user.lastName,
          phone: user.phone,
          emailVerified: user.emailVerified,
          requiresEmailVerification: user.requiresEmailVerification,
        };
      },
    }),
    ...oauthProviderConfig(),
  ],
  callbacks: {
    async signIn({ user, account, profile }) {
      if (!account || account.provider === "credentials" || !user.id) {
        return true;
      }

      const profileAsRecord =
        profile && typeof profile === "object"
          ? (profile as Record<string, unknown>)
          : undefined;
      const nameParts = resolveNameParts(profileAsRecord, user.name);

      const usableEmail = typeof user.email === "string" && user.email.includes("@");
      await prisma.user.update({
        where: { id: user.id },
        data: {
          firstName: nameParts.firstName,
          lastName: nameParts.lastName,
          requiresEmailVerification: !usableEmail,
          emailVerified: usableEmail ? user.emailVerified ?? new Date() : null,
        },
      });

      return true;
    },
    async jwt({ token }) {
      if (!token.sub) {
        return token;
      }

      const dbUser = await prisma.user.findUnique({
        where: { id: token.sub },
        select: {
          role: true,
          firstName: true,
          lastName: true,
          phone: true,
          email: true,
          name: true,
          image: true,
          emailVerified: true,
          requiresEmailVerification: true,
        },
      });

      if (!dbUser) {
        return token;
      }

      token.role = dbUser.role;
      token.firstName = dbUser.firstName;
      token.lastName = dbUser.lastName;
      token.phone = dbUser.phone;
      token.email = dbUser.email ?? undefined;
      token.name = dbUser.name ?? undefined;
      token.picture = dbUser.image ?? undefined;
      token.emailVerified = Boolean(dbUser.emailVerified);
      token.requiresEmailVerification = dbUser.requiresEmailVerification;

      return token;
    },
    async session({ session, token }) {
      if (!session.user || !token.sub) {
        return session;
      }

      session.user.id = token.sub;
      session.user.role = (token.role as Role | undefined) ?? Role.USER;
      session.user.firstName = token.firstName ?? null;
      session.user.lastName = token.lastName ?? null;
      session.user.phone = token.phone ?? null;
      session.user.email = token.email ?? null;
      session.user.name = token.name ?? null;
      session.user.image = token.picture ?? null;
      session.user.emailVerified = token.emailVerified === true;
      session.user.requiresEmailVerification =
        token.requiresEmailVerification === true;

      return session;
    },
  },
};

export function auth() {
  return getServerSession(authOptions);
}
