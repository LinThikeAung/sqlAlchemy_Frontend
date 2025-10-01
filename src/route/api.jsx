// src/route/api.jsx
import axios from "axios";

const API_URL = "http://127.0.0.1:8000/users";

const api = axios.create({
    baseURL: API_URL,
    headers: { "Content-Type": "application/json" },
});

export const getUsers = async () => (await api.get("/users")).data;
export const getUser = async (id) => (await api.get(`/users/${id}`)).data;
export const createUser = async (data) => (await api.post("/users", data)).data;
export const updateUser = async (id, data) => (await api.put(`/users/${id}`, data)).data;
export const deleteUser = async (id) => (await api.delete(`/users/${id}`)).data;
