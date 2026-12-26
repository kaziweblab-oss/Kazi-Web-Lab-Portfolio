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
export const updateProject = async (id, data) => {
  try {
    const response = await API.patch(`/api/projects/${id}`, data, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return {
      success: true,
      message:
        response.data?.message || "Project Details Updated Successfully.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error.response?.data?.message || "Failed to Update Project Details.",
    };
  }
};

// technologies api calling
export const fetchTechnologies = () => API.get("/api/technologies");
export const updateTechnologies = async (data) => {
  try {
    const response = await API.put("/api/technologies", data);

    return {
      success: true,
      message:
        response?.data?.message || "Technologies Data Updated Successfully.",
      data: response.data,
    };
  } catch (error) {
    return {
      success: false,
      message: error.response?.data?.message || "Technologies Update Failed.",
    };
  }
};

export const removeTechnologyAPI = async (data) => {
  try {
    const response = await API.delete("/api/technologies", { data });

    return {
      success: true,
      message: response?.data?.message || "Technologies Removed Successfully.",
    };
  } catch (error) {
    return {
      success: false,
      message: error?.response?.data?.message || "Technologies Removed Failed.",
    };
  }
};

// users api calling
export const fetchAdmin = () => API.get("/api/admin");

export const loginAdmin = (email, pass) =>
  API.post("/api/admin", { email, pass });

export const logoutAdmin = () => API.post("/api/admin/logout");

const DEVTOOLAPI = axios.create({
  baseURL: "https://raw.githubusercontent.com",
});
// fetch all dev tools
export const fetchAllDevTools = () =>
  DEVTOOLAPI.get("/devicons/devicon/master/devicon.json");
