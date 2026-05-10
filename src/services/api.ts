import axios from 'axios';

// Support runtime configuration via window._env_ (injected by Docker entrypoint)
// Fallback to Vite build-time env or local default
const getApiUrl = () => {
  if (typeof window !== 'undefined' && (window as any)._env_?.VITE_API_BASE_URL) {
    return (window as any)._env_.VITE_API_BASE_URL;
  }
  return import.meta.env.VITE_API_BASE_URL || '/api';
};

const API_BASE_URL = getApiUrl();

export interface Task {
  id: number;
  title: string;
  content: string | null;
  completed: boolean;
  createdAt: string;
  updatedAt: string;
}

export type CreateTaskInput = {
  title: string;
  content?: string;
};

export type UpdateTaskInput = {
  title?: string;
  content?: string;
  completed?: boolean;
};

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getTasks = async (): Promise<Task[]> => {
  const response = await api.get<Task[]>('/tasks');
  return response.data;
};

export const getTask = async (id: number): Promise<Task> => {
  const response = await api.get<Task>(`/tasks/${id}`);
  return response.data;
};

export const createTask = async (task: CreateTaskInput): Promise<Task> => {
  const response = await api.post<Task>('/tasks', task);
  return response.data;
};

export const updateTask = async (id: number, task: UpdateTaskInput): Promise<Task> => {
  const response = await api.patch<Task>(`/tasks/${id}`, task);
  return response.data;
};

export const deleteTask = async (id: number): Promise<void> => {
  await api.delete(`/tasks/${id}`);
};

export default api;
