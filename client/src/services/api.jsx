import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

// contact api calling
export const fetchContacts = () => API.get("/api/contacts");

// project api calling
export const fetchProjects = () => API.get("/api/projects");
export const fetchProject = (id) => API.get(`/api/projects/${id}`);

// technologies api calling
export const fetchTechnologies = () => API.get("/api/technologies");

// users api calling
export const fetchAdmin = () => API.get("/api/admin");

export const loginAdmin = (email, pass) =>
  API.post("/api/admin", { email, pass });

export const logoutAdmin = () => API.post("/api/admin/logout");
