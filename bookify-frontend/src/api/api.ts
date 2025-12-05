import axios from "axios";

export const api = axios.create({
  baseURL: "http://localhost:5210/api",
});

/* ------------------ HOTELS ------------------ */
export const HotelsAPI = {
  getAll: () => api.get("/hotels"),
  create: (data: any) => api.post("/hotels", data),
  update: (id: number, data: any) => api.put(`/hotels/${id}`, data),
  delete: (id: number) => api.delete(`/hotels/${id}`),
};

/* ------------------ ROOMS ------------------ */
export const RoomsAPI = {
  getAll: () => api.get("/rooms"),
  create: (data: any) => api.post("/rooms", data),
  update: (id: number, data: any) => api.put(`/rooms/${id}`, data),
  delete: (id: number) => api.delete(`/rooms/${id}`),
};
