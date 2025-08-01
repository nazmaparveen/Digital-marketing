import { apiClient } from "../config/apiClient";
import { apiClients } from "../config/apiClients";

// 🔍 Fetch all patients
export const fetchMedicationsAPI = (): Promise<any> =>
  apiClient<any>('/medications/', 'GET')

// ➕ Create a patient
export const createMedicationsAPI = (data: any): Promise<any> =>
  apiClients<any>('/medications/', 'POST', data);

// 🔄 Update a patient
export const updateMedicationsAPI = (id: number, data: any): Promise<any> =>
  apiClients<any>(`/medications/${id}`, 'PUT', data);

// ❌ Delete a patient
export const deleteMedicationsAPI = (id: number): Promise<any> =>
  apiClients<any>(`/medications/${id}`, 'DELETE');
