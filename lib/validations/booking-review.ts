import { BookingStatus, ReviewStatus } from "@prisma/client";
import { z } from "zod";

export const bookingCreateSchema = z.object({
  tourSlug: z.string().trim().min(1),
  preferredDate: z
    .string()
    .trim()
    .min(1, "Please select your preferred date.")
    .refine((value) => !Number.isNaN(Date.parse(value)), "Please enter a valid date."),
  guestCount: z.coerce
    .number()
    .int("Guests must be a whole number.")
    .min(1, "At least one guest is required.")
    .max(30, "For larger groups, please contact us directly."),
  phone: z
    .string()
    .trim()
    .min(6, "Please provide a contact number.")
    .max(40, "Contact number is too long."),
  message: z.string().trim().max(1000).optional(),
});

export const bookingStatusSchema = z.object({
  bookingId: z.string().trim().min(1),
  status: z.nativeEnum(BookingStatus),
});

export const reviewCreateSchema = z.object({
  tourSlug: z.string().trim().min(1),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z
    .string()
    .trim()
    .min(20, "Please share at least 20 characters.")
    .max(1500, "Review is too long."),
});

export const reviewModerationSchema = z.object({
  reviewId: z.string().trim().min(1),
  status: z.enum([ReviewStatus.APPROVED, ReviewStatus.REJECTED, ReviewStatus.HIDDEN]),
});
