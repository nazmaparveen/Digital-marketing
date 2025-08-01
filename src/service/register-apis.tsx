import { RegisterFormSchema } from "../schema/register-schema";

interface RegisterResponse {
  message: string;
  user?: {
    id: string;
    username: string;
    email: string;
  };
  token?: string;
}

export async function registerAPI(data: RegisterFormSchema): Promise<RegisterResponse> {
  const res = await fetch("http://localhost:4000/api/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });

  const result = await res.json();

  if (!res.ok) {
    const error = new Error(result.message || "Registration failed");
    (error as any).status = res.status;
    (error as any).errorDetails = result;
    throw error;
  }

  return result;
}
