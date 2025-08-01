import { z } from "zod";

export const assignmentSchema = z.object({
  patientId: z.number().min(1, "Patient ID is required"),
  medicationId: z.number().min(1, "Medication ID is required"),
  startDate: z.string().nonempty("Start date is required"),
  endDate: z.string().nonempty("End date is required"),
});

export type AssignmentFormSchema = z.infer<typeof assignmentSchema>;
