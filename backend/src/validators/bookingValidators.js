import { z } from "zod";

export const createBookingSchema = z.object({
  productId: z.string().min(3),
  customerName: z.string().min(2).max(120),
  contact: z.string().min(5).max(120),
  notes: z.string().max(500).optional().default(""),
});

export const bookingLookupSchema = z.object({
  contact: z.string().min(3).max(120),
});

export const updateBookingSchema = z.object({
  status: z.enum(["Booked", "Sold", "Delivered", "Cancelled"]),
});
