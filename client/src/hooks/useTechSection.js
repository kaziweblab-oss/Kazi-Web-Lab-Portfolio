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
    addTechnologies: [],
    removeTechnologies: [],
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
    addTechnology: (state, action) => {
      const { name, icon } = action.payload;
      const technology = {
        name,
        icon,
      };
      if (!state.technologies.includes(technology)) {
        state.addTechnologies.push(technology);
      }
    },
    removeTechnology: (state, action) => {
      const technology = action.payload;
      if (
        state.technologies.some((tech) => tech.name === technology) &&
        !state.removeTechnologies.includes(technology)
      ) {
        state.removeTechnologies.push(technology);
      }
      if (state.addTechnologies.some((tech) => tech.name === technology)) {
        state.addTechnologies = state.addTechnologies.filter(
          (tech) => tech.name !== technology,
        );
      }
    },
    resetTechUpdate: (state) => {
      state.addTechnologies = [];
      state.removeTechnologies = [];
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
  setTechWindow,
  addTechnology,
  removeTechnology,
  resetTechUpdate,
  setUpdating,
} = techDetailsSlice.actions;

export default techDetailsSlice.reducer;
