// src/api/blogAPI.ts
import { apiClients } from "../config/apiClients";

export const createBlogAPI = (data: {
  title: string;
  author: string;
  date: string;
  category: string;
  tags: string[];
  thumbnail: string;
  excerpt: string;
  content: string;
}): Promise<any> => apiClients("/blogs", "POST", data);

export const getBlogsAPI = (): Promise<any> =>
  apiClients("/blogs", "GET");

export const getBlogByIdAPI = (id: number): Promise<any> =>
  apiClients(`/blogs/${id}`, "GET");

export const updateBlogAPI = (id: number, data: Partial<any>): Promise<any> =>
  apiClients(`/blogs/${id}`, "PATCH", data);

export const deleteBlogAPI = (id: number): Promise<any> =>
  apiClients(`/blogs/${id}`, "DELETE");
