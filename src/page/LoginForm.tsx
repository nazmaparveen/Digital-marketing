"use client";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, LoginFormSchema } from "../schema/login-schema";
import { loginAPI } from "../service/login-apis";
import { useMutation } from "@tanstack/react-query";
import { toast } from "react-toastify";
import RegisterForm from "./RegisterForm";
import { useNavigate } from "react-router-dom"; // ✅ Add this

const LoginForm = () => {
  const [showRegister, setShowRegister] = useState(false);
  const navigate = useNavigate(); 

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormSchema>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const mutation = useMutation({
    mutationFn: loginAPI,
    onSuccess: (data) => {
      toast.success(data.message || "Login successful");
      navigate("/profile"); // ✅ Redirect after login
    },
    onError: (error: any) => {
      toast.error(error?.message || "Login failed");
    },
  });

  const onSubmit = (data: LoginFormSchema) => {
    mutation.mutate(data);
  };

  if (showRegister) {
    return <RegisterForm onClose={() => setShowRegister(false)} />;
  }

  return (
    <div className="flex justify-center items-center min-h-screen bg-gray-100">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white p-8 rounded-lg shadow-md w-full max-w-sm"
      >
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <div className="mb-4">
          <label className="block font-semibold mb-1">Email</label>
          <input
            {...register("email")}
            type="email"
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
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
            className="w-full px-3 py-2 border rounded focus:outline-none focus:ring focus:border-blue-300"
            placeholder="********"
          />
          {errors.password && (
            <p className="text-red-500 text-sm mt-1">{errors.password.message}</p>
          )}
        </div>

        <div className="flex justify-between mt-6">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded"
          >
            Login
          </button>

          <button
            type="button"
            onClick={() => setShowRegister(true)}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
          >
            Register
          </button>
        </div>
      </form>
    </div>
  );
};

export default LoginForm;
