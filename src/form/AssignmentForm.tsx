"use client";
import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AssignmentFormSchema, assignmentSchema } from "../schema/assignment-schema";
import { createAssignmentsAPI } from "../service/assignment-apis";

type Props = {
  onClose: () => void;
  assignment?: AssignmentFormSchema;
};

const AssignmentForm = ({ onClose, assignment }: Props) => {
  const queryClient = useQueryClient();

  const methods = useForm<AssignmentFormSchema>({
    resolver: zodResolver(assignmentSchema),
    defaultValues: {
      patientId: assignment?.patientId || 0,
      medicationId: assignment?.medicationId || 0,
      startDate: assignment?.startDate || "",
      endDate: assignment?.endDate || "",
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  const mutation = useMutation({
    mutationFn: createAssignmentsAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Assignment saved successfully");
      queryClient.invalidateQueries({ queryKey: ["assignments"] });
      reset();
      onClose();
    },
    onError: () => toast.error("Failed to save assignment"),
  });

  const onSubmit = (formData: AssignmentFormSchema) => {
    mutation.mutate(formData);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="font-semibold">Patient ID:</label>
          <input
            type="number"
            {...register("patientId", { valueAsNumber: true })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Patient ID"
          />
          {errors.patientId && <p className="text-red-500">{errors.patientId.message}</p>}
        </div>

        <div>
          <label className="font-semibold">Medication ID:</label>
          <input
            type="number"
            {...register("medicationId", { valueAsNumber: true })}
            className="w-full px-3 py-2 border rounded"
            placeholder="Medication ID"
          />
          {errors.medicationId && <p className="text-red-500">{errors.medicationId.message}</p>}
        </div>

        <div>
          <label className="font-semibold">Start Date:</label>
          <input
            type="datetime-local"
            {...register("startDate")}
            className="w-full px-3 py-2 border rounded"
          />
          {errors.startDate && <p className="text-red-500">{errors.startDate.message}</p>}
        </div>

        <div>
          <label className="font-semibold">End Date:</label>
          <input
            type="datetime-local"
            {...register("endDate")}
            className="w-full px-3 py-2 border rounded"
          />
          {errors.endDate && <p className="text-red-500">{errors.endDate.message}</p>}
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={onClose}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default AssignmentForm;
