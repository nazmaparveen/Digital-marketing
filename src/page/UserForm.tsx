"use client";

import React, { useEffect } from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import clsx from "clsx";

import { updateUserAPI, deleteUserAPI } from "../service/user-apis";
import { UpdateUserFormSchema, userUpdateSchema } from "../schema/user-schema";

type Props = {
  userData?: UpdateUserFormSchema;
  onClose?: () => void;
};

const UserForm = ({ userData, onClose }: Props) => {
  const methods = useForm<UpdateUserFormSchema>({
    resolver: zodResolver(userUpdateSchema),
    defaultValues: userData || {
      username: "",
      email: "",
    //   phone: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setError,
  } = methods;

  const queryClient = useQueryClient();

  useEffect(() => {
    if (userData) {
      reset(userData);
    }
  }, [userData, reset]);

  const mutation = useMutation({
    mutationFn: (formData: UpdateUserFormSchema) => 
      updateUserAPI(formData, userData?.id?.toString() || ''),
    onSuccess: () => {
      toast.success(userData ? "User updated successfully" : "User created successfully");
      // Invalidate and refetch users query
      queryClient.invalidateQueries({ queryKey: ["users"] });
      onClose?.();
    },
    onError: (error: any) => {
      console.error('Update error:', error);
      const message =
        error?.response?.data?.message ||
        error?.errorDetails?.message ||
        error?.message ||
        "Update failed";

      toast.error(message);

      if (typeof message === "string" && message.includes("taken")) {
        setError("username", {
          type: "manual",
          message: "Username is already taken",
        });
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: () => {
      if (!userData?.id) throw new Error("User ID is required");
      return deleteUserAPI(userData.id.toString());
    },
    onSuccess: () => {
      toast.success("User deleted successfully");
      onClose?.();
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.errorDetails?.message ||
        error?.message ||
        "Delete failed";

      toast.error(message);
    },
  });

  const onSubmit = (formData: UpdateUserFormSchema) => {
    console.log('Submitting form with data:', formData);
    mutation.mutate(formData);
  };

  const handleDelete = () => {
    if (!userData?.id) return;
    const confirmDelete = window.confirm("Are you sure you want to delete this user? This action cannot be undone.");
    if (confirmDelete) {
      deleteMutation.mutate();
    }
  };

  return (
    <FormProvider {...methods}>
      <div className="bg-white p-8 rounded shadow-md">
        <h2 className="text-2xl font-bold text-center mb-6">
          {userData ? "Edit User" : "Create User"}
        </h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="mb-4">
            <label htmlFor="username" className="block font-semibold mb-1">
              Username
              <span className="text-xs text-gray-500 ml-1">(must be unique)</span>
            </label>
            <input
              {...register("username")}
              id="username"
              className={clsx(
                "w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300",
                { "border-red-500": errors.username }
              )}
              placeholder="Enter username"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          <div className="mb-4">
            <label htmlFor="email" className="block font-semibold mb-1">Email</label>
            <input
              {...register("email")}
              id="email"
              type="email"
              className={clsx(
                "w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300",
                { "border-red-500": errors.email }
              )}
              placeholder="Enter email"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          {/* <div className="mb-4">
            <label htmlFor="phone" className="block font-semibold mb-1">Phone</label>
            <input
              {...register("phone")}
              id="phone"
              type="tel"
              className={clsx(
                "w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300",
                { "border-red-500": errors.phone }
              )}
              placeholder="Enter phone number"
            />
            {errors.phone && (
              <p className="text-red-500 text-sm mt-1">{errors.phone.message}</p>
            )}
          </div> */}

          <button
            type="submit"
            disabled={mutation.isPending}
            className={clsx(
              "w-full px-4 py-2 rounded text-white",
              mutation.isPending
                ? "bg-blue-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            )}
          >
            {mutation.isPending
              ? "Processing..."
              : userData
                ? "Update User"
                : "Create User"}
          </button>

          {userData?.id && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={deleteMutation.isPending}
              className={clsx(
                "w-full mt-2 px-4 py-2 rounded text-white",
                deleteMutation.isPending
                  ? "bg-red-400 cursor-not-allowed"
                  : "bg-red-600 hover:bg-red-700"
              )}
            >
              {deleteMutation.isPending ? "Deleting..." : "Delete User"}
            </button>
          )}
        </form>
      </div>
    </FormProvider>
  );
};

export default UserForm;
