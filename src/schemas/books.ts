import { z } from "zod";

export const createBookSchema = z.object({
  createdBy: z.number().int().positive("Creator ID is required"),
  title: z.string().min(1, "Title is required"),
  description: z.string().optional(),
  imageUrl: z.string().url().optional(),
  authorFirstName: z.string().min(1, "Author first name is required"),
  authorLastName: z.string().min(1, "Author last name is required"),
  price: z.number().positive("Price must be greater than 0"),
});

export const bookSchema = createBookSchema.extend({
  idBook: z.number(),
  createdAt: z.date(),
});

export type CreateBook = z.infer<typeof createBookSchema>;
export type Book = z.infer<typeof bookSchema>;
