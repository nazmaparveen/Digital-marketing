"use client";
import React from "react";
import { useForm, FormProvider } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "react-toastify";
import { useMutation } from "@tanstack/react-query";
import { registerSchema, RegisterFormSchema } from "../schema/register-schema";
import { useNavigate } from "react-router-dom";
import { registerAPI } from "../service/register-apis";
import clsx from "clsx";

type Props = {
  onClose?: () => void;
};

const RegisterForm = ({ onClose }: Props) => {
  const navigate = useNavigate();

  const methods = useForm<RegisterFormSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
    setError, // ✅ Make sure this is included
  } = methods;

  const mutation = useMutation({
    mutationFn: registerAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Registration successful");
      navigate("/user");
      onClose?.(); // closes modal if RegisterForm is shown from LoginForm
    },
    onError: (error: any) => {
      const message =
        error?.response?.data?.message ||
        error?.errorDetails?.message ||
        error?.message ||
        "Registration failed";

      toast.error(message);

      if (typeof message === "string" && message.includes("already taken")) {
        setError("username", {
          type: "manual",
          message: "Username is already taken",
        });
      }
    },
  });

  const onSubmit = (formData: RegisterFormSchema) => {
    mutation.mutate(formData);
  };

  return (
    <FormProvider {...methods}>
      <div className="flex justify-center items-center min-h-screen bg-gray-100">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
        >
          <h2 className="text-2xl font-bold text-center mb-6">Register</h2>

          <div className="mb-4">
            <label htmlFor="username">Username</label>
            <input
              {...register("username")}
              className={clsx("w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300", {
                "border-red-500": errors.username,
              })}
              placeholder="Enter your username"
            />
            {errors.username && (
              <p className="text-red-500 text-sm mt-1">{errors.username.message}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Email</label>
            <input
              {...register("email")}
              type="email"
              className={clsx("w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300", {
                "border-red-500": errors.email,
              })}
              placeholder="you@example.com"
            />
            {errors.email && (
              <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
            )}
          </div>

          <div className="mb-4">
            <label className="block font-semibold mb-1">Password</label>
            <input
              {...register("password")}
              type="password"
              className={clsx("w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300", {
                "border-red-500": errors.password,
              })}
              placeholder="********"
            />
            {errors.password && (
              <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
            )}
          </div>

          <div className="flex justify-between mt-6">
            <button
              type="submit"
              className="bg-green-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
            >
              Submit
            </button>
          </div>

          <div className="flex justify-end mt-4">
            <button
              type="button"
              onClick={() => navigate("/login")}
              className="text-blue-500 hover:underline"
            >
              Already have an account? Login
            </button>
          </div>
        </form>
      </div>
    </FormProvider>
  );
};

export default RegisterForm;
