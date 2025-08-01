import { z } from "zod";

export const userUpdateSchema = z.object({
  id: z.number().optional(), // Add this if you're editing by ID
  username: z.string().min(3, "Username must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
});

export type UpdateUserFormSchema = z.infer<typeof userUpdateSchema>;
