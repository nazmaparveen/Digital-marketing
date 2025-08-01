"use client";
import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { MedicationFormSchema, medicationSchema } from "../schema/medication-schema";
import { createMedicationsAPI } from "../service/medication-apis";

type Props = {
  onClose: () => void;
  medication?: MedicationFormSchema;
};

const MedicationForm = ({ onClose, medication }: Props) => {
  const queryClient = useQueryClient();

  const methods = useForm<MedicationFormSchema>({
    resolver: zodResolver(medicationSchema),
    defaultValues: {
      name: medication?.name || "",
      dosage: medication?.dosage || "",
      frequency: medication?.frequency || "",
    },
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = methods;

  const mutation = useMutation({
    mutationFn: createMedicationsAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Medication saved successfully");
      queryClient.invalidateQueries({ queryKey: ["medications"] });
      reset();
      onClose();
    },
    onError: () => toast.error("Failed to save medication"),
  });

  const onSubmit = (formData: MedicationFormSchema) => {
    mutation.mutate(formData);
  };

  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label className="font-semibold">Name:</label>
          <input
            {...register("name")}
            className="w-full px-3 py-2 border rounded"
            placeholder="Medication name"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="font-semibold">Dosage:</label>
          <input
            {...register("dosage")}
            className="w-full px-3 py-2 border rounded"
            placeholder="e.g. 500mg"
          />
          {errors.dosage && <p className="text-red-500">{errors.dosage.message}</p>}
        </div>

        <div>
          <label className="font-semibold">Frequency:</label>
          <input
            {...register("frequency")}
            className="w-full px-3 py-2 border rounded"
            placeholder="e.g. Twice a day"
          />
          {errors.frequency && <p className="text-red-500">{errors.frequency.message}</p>}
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

export default MedicationForm;
