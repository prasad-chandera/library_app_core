import { z } from "zod";

export const createUserSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  profileImageUrl: z.string().url().optional(),
  gender: z.string().optional(),
});

export const userSchema = createUserSchema.extend({
  idUser: z.number(),
  createdAt: z.date(),
});

export type CreateUser = z.infer<typeof createUserSchema>;
export type User = z.infer<typeof userSchema>;
