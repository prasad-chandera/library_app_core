import { z } from "zod";

export const signupSchema = z.object({
  firstName: z.string().min(1, "First name is required").trim(),
  lastName: z.string().min(1, "Last name is required").trim().optional(),
  emailId: z.string().email("Invalid email address").trim(),
  password: z.string().min(6, "Password must be at least 6 characters").min(1, "Password is required"),
  profileImageUrl: z.string().url("Invalid URL format").optional(),
  gender: z.enum(["MALE", "FEMALE", "OTHER"]).optional(),
});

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

export type SignupRequest = z.infer<typeof signupSchema>;
export type CreateUser = z.infer<typeof createUserSchema>;
export type User = z.infer<typeof userSchema>;
