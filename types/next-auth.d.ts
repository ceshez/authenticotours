import { DefaultSession } from "next-auth";
import { Role } from "@prisma/client";

declare module "next-auth" {
  interface Session {
    user: DefaultSession["user"] & {
      id: string;
      role: Role;
      firstName?: string | null;
      lastName?: string | null;
      phone?: string | null;
      emailVerified: boolean;
      requiresEmailVerification: boolean;
    };
  }

  interface User {
    role?: Role;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    emailVerified?: Date | null;
    requiresEmailVerification?: boolean;
  }
}

declare module "next-auth/jwt" {
  interface JWT {
    role?: Role;
    firstName?: string | null;
    lastName?: string | null;
    phone?: string | null;
    emailVerified?: boolean;
    requiresEmailVerification?: boolean;
  }
}
