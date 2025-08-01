import { UpdateUserFormSchema } from "../schema/user-schema";
import { apiClients } from "../config/apiClients";

export interface APIResponse {
  message: string;
  user?: UpdateUserFormSchema;
}

export const getAllUsersAPI = async (): Promise<UpdateUserFormSchema[]> => {
  return await apiClients("/api/users", "GET");
};

export const updateUserAPI = async (
  data: UpdateUserFormSchema,
  userId: string
): Promise<APIResponse> => {
  const isUpdate = Boolean(userId);
  const endpoint = isUpdate ? `/api/users/${userId}` : '/api/users';
  const method = isUpdate ? 'PUT' : 'POST';
  
  return await apiClients(endpoint, method, data);
};

export const deleteUserAPI = async (userId: string): Promise<APIResponse> => {
  return await apiClients(`/api/users/${userId}`, "DELETE");
};
