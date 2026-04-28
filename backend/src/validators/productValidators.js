import { z } from "zod";
import { categories } from "../models/Product.js";

const optionalBooleanSchema = z.preprocess((value) => {
  if (value === undefined || value === "") {
    return undefined;
  }

  if (typeof value === "boolean") {
    return value;
  }

  if (typeof value === "string") {
    return ["true", "1", "on"].includes(value.toLowerCase());
  }

  return value;
}, z.boolean().optional());

export const createProductSchema = z.object({
  name: z.string().min(2).max(120),
  description: z.string().min(10).max(2000),
  price: z.coerce.number().min(0),
  category: z.enum(categories),
  stock: z.coerce.number().int().min(0),
  featured: optionalBooleanSchema.default(false),
  imageUrl: z.string().url().optional().or(z.literal("")),
});

export const updateProductSchema = createProductSchema.partial();

export const productQuerySchema = z.object({
  page: z.coerce.number().int().min(1).optional().default(1),
  limit: z.coerce.number().int().min(1).max(48).optional().default(12),
  category: z.string().optional(),
  availability: z.enum(["Available", "Booked", "Sold Out"]).optional(),
  minPrice: z.coerce.number().min(0).optional(),
  maxPrice: z.coerce.number().min(0).optional(),
  search: z.string().optional(),
  sort: z
    .enum(["latest", "price-asc", "price-desc", "name-asc"])
    .optional()
    .default("latest"),
  featured: optionalBooleanSchema,
});
