import React from "react";
import { FormProvider, SubmitHandler, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useQueryClient } from "@tanstack/react-query";
import { createPatientAPI, updatePatientAPI } from "../service/patients-apis";
import { patientSchema } from "../schema/patient-schema";
import type { PatientFormSchema } from "../schema/patient-schema";


type Props = {
  handleClose: () => void;
  patient: PatientFormSchema;
};

const PatientForm = ({ handleClose, patient }: Props) => {
  const queryClient = useQueryClient();

 const methods = useForm<PatientFormSchema>({
  resolver: zodResolver(patientSchema),
  defaultValues: patient,
  mode: "onChange", // Ensures form validity updates on change
});


  const {
    handleSubmit,
    register,
    reset,
    formState: { errors },
  } = methods;

  // const onSubmit: SubmitHandler<PatientFormSchema> = async (formData) => {
  //   try {
  //     const result = await createPatientAPI(formData); // API should handle create or update
  //     toast.success(result.message || "Patient saved successfully");
  //     queryClient.invalidateQueries({ queryKey: ["patients"] });
  //     reset();
  //     handleClose();
  //   } catch (error) {
  //     toast.error("An error occurred while saving patient");
  //   }
  // };


  const onSubmit: SubmitHandler<PatientFormSchema> = async (formData) => {
  try {
    let result;
    if (patient?.id) {
      result = await updatePatientAPI(patient.id, formData);
    } else {
      result = await createPatientAPI(formData);
    }
    toast.success(result.message || "Patient saved successfully");
    queryClient.invalidateQueries({ queryKey: ["patients"] });
    reset();
    handleClose();
  } catch (error) {
    toast.error("An error occurred while saving patient");
  }
};


  return (
    <FormProvider {...methods}>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div>
          <label><strong>Name:</strong></label>
          <input
            {...register("name")}
            className="w-full px-3 py-2 border rounded"
            placeholder="Enter name"
          />
          {errors.name && <p className="text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label><strong>Email:</strong></label>
          <input
            {...register("email")}
            className="w-full px-3 py-2 border rounded"
            placeholder="Enter email"
          />
          {errors.email && <p className="text-red-500">{errors.email.message}</p>}
        </div>

        <div>
          <label><strong>Date of Birth:</strong></label>
          <input
            type="date"
            {...register("dob")}
            className="w-full px-3 py-2 border rounded"
          />
          {errors.dob && <p className="text-red-500">{errors.dob.message}</p>}
        </div>

        <div className="flex justify-end gap-4 pt-4">
          <button
  type="submit"
  disabled={!methods.formState.isValid}
  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
>
  Submit
</button>

          <button
            type="button"
            onClick={handleClose}
            className="bg-gray-400 text-white px-4 py-2 rounded hover:bg-gray-500"
          >
            Cancel
          </button>
        </div>
      </form>
    </FormProvider>
  );
};

export default PatientForm;
