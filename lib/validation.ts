import { z } from "zod";

export const SignInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required")
    .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Invalid email"),

  password: z
    .string()
    .min(6, "Min 6 words are required")
    .max(100, "Maximum word can be 100"),
});

export const SignUpSchema = z.object({
  username: z.string().trim().min(1, "Email is required"),
 name: z.string().trim().min(1, "Email is required"),

  email: z.string().trim().min(1, "Email is required")
  .refine((v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v), "Invalid email"),

  password: z
    .string()
    .min(6, "Min 6 words are required")
    .max(100, "Maximum word can be 100"),
});
