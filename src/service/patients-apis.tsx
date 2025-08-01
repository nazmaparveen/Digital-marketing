import { apiClient } from "../config/apiClient";
import { apiClients } from "../config/apiClients";

// 🔍 Fetch all patients
export const fetchPatientsAPI = (): Promise<any> =>
  apiClient<any>('/patients/', 'GET')

// ➕ Create a patient
export const createPatientAPI = (data: any): Promise<any> =>
  apiClients<any>('/patients/', 'POST', data);

// 🔄 Update a patient
export const updatePatientAPI = (id: number, data: any): Promise<any> =>
  apiClients<any>(`/patients/${id}`, 'PUT', data);

// ❌ Delete a patient
export const deletePatientAPI = (id: number): Promise<any> =>
  apiClients<any>(`/patients/${id}`, 'DELETE');

