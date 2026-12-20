import { createSlice } from "@reduxjs/toolkit";
import { getTechnologiesData } from "../store/slices/technologiesSlice";
export const techDetailsSlice = createSlice({
  name: "techDetails",
  initialState: {
    isEditMode: false,
    isAdmin: false,
    isLoading: false,
    isUpdating: false,
    isTechWindow: false,
    technologiesError: null,
    technologies: [],
  },
  reducers: {
    setEditMode: (state, action) => {
      state.isEditMode = action.payload;
    },
    setTechWindow: (state, action) => {
      state.isTechWindow = action.payload;
    },
    setAdmin: (state, action) => {
      state.isAdmin = action.payload;
    },
    addTechnologies: (state, action) => {
      const { technology } = action.payload;
      if (!state.technologies.includes(technology)) {
        state.technologies.push(technology);
      }
    },
    removeTechnologies: (state, action) => {
      const { technologies } = action.payload;
      if (state.technologies.includes(technologies)) {
        state.technologies = state.technologies.filter(
          (technology) => technology !== technologies,
        );
      }
    },
    setUpdating: (state, action) => {
      state.isUpdating = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getTechnologiesData.pending, (state) => {
        state.isLoading = true;
        state.technologiesError = null;
        state.technologies = [];
      })
      .addCase(getTechnologiesData.fulfilled, (state, action) => {
        state.technologies = action.payload.data[0].technologies;
        state.isLoading = false;
        state.technologiesError = null;
      })
      .addCase(getTechnologiesData.rejected, (state, action) => {
        state.isLoading = false;
        state.technologies = [];
        state.technologiesError =
          action.payload || action.error?.message || "Something went wrong";
      });
  },
});

export const {
  setEditMode,
  setAdmin,
  setTechnologies,
  setTechWindow,
  addTechnologies,
  removeTechnologies,
} = techDetailsSlice.actions;

export default techDetailsSlice.reducer;
