import { apiClient } from "../config/apiClient";
import { apiClients } from "../config/apiClients";

// 🔍 Fetch all assignments
export const fetchAssignmentsAPI = (): Promise<any> =>
  apiClient<any>('/assignments/', 'GET');

// ➕ Create an assignment
export const createAssignmentAPI = (data: any): Promise<any> =>
  apiClients<any>('/assignments/', 'POST', data);

// 🔄 Update an assignment
export const updateAssignmentAPI = (id: number, data: any): Promise<any> =>
  apiClients<any>(`/assignments/${id}`, 'PUT', data);

// ❌ Delete an assignment
export const deleteAssignmentAPI = (id: number): Promise<any> =>
  apiClients<any>(`/assignments/${id}`, 'DELETE');


export const createAssignmentsAPI = (data: any): Promise<any> =>
  apiClients<any>('/assignments/', 'POST', data);
