import { apiClients } from "../config/apiClients";

export const loginAPI = (data: { email: string; password: string }): Promise<any> =>
  apiClients("/api/login", "POST", data);


