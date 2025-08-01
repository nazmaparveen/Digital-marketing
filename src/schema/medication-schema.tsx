import { z } from "zod";

export const medicationSchema = z.object({
  name: z.string().min(2, "Name is required"),
  dosage: z.string().min(1, "Dosage is required"),
  frequency: z.string().min(1, "Frequency is required"),
});

export type MedicationFormSchema = z.infer<typeof medicationSchema>;
