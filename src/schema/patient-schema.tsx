import { z } from "zod";

// export const patientSchema = z.object({
//   name: z.string().min(2, "Name must be at least 2 characters"),

//   email: z
//     .string()
//     .email("Invalid email format")
//     .min(5, "Email is required"),

//   dob: z
//     .string()
//     .refine(
//       (val) => !isNaN(Date.parse(val)),
//       "Date of birth must be a valid ISO date-time string (e.g., 1990-01-01T00:00:00.000Z)"
//     ),
// });

// export type PatientFormSchema = z.infer<typeof patientSchema>;


// patient-schema.ts

export const patientSchema = z.object({
  id: z.number().optional(),
  name: z.string().min(1, "Name is required"),
  email: z.string().email("Invalid email address"),
  dob: z
    .string()
    .refine((val) => !isNaN(Date.parse(val)), {
      message: "Invalid date format",
    }),
});

export type PatientFormSchema = z.infer<typeof patientSchema>;

