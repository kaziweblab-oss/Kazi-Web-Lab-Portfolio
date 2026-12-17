import { createSlice } from "@reduxjs/toolkit";

const projectDetailsSlice = createSlice({
  name: "projectDetails",
  initialState: {
    projectData: {
      project: "loading",
      projectError: null,
    },
    technologiesData: {
      technologies: "loading",
      technologiesError: null,
    },
    isEditMode: false,
    isAdmin: false,
    formValue: {
      name: "",
      desc: "",
      liveUrl: "",
      thumbnail: "",
      usedTools: [],
    },
  },
  reducers: {
    setProjectData: (state, action) => {
      if ("project" in action.payload) {
        state.projectData.project = action.payload.project;
      }
      if ("projectError" in action.payload) {
        state.projectData.projectError = action.payload.projectError;
      }
    },
    setTechnologiesData: (state, action) => {
      if ("technologies" in action.payload) {
        state.technologiesData.technologies = action.payload.technologies;
      }
      if ("technologiesError" in action.payload) {
        state.technologiesData.technologiesError =
          action.payload.technologiesError;
      }
    },
    setFormValue: (state, action) => {
      state.formValue = action.payload;
    },
    setEditMode: (state, action) => {
      state.isEditMode = action.payload;
    },
    setAdmin: (state, action) => {
      state.isAdmin = action.payload;
    },
    updateFiled: (state, action) => {
      const { name, value } = action.payload;
      state.formValue[name] = value;
    },
    addTool: (state, action) => {
      const { tool } = action.payload;
      if (!state.formValue.usedTools.includes(tool)) {
        state.formValue.usedTools.push(tool);
      }
    },
    removeTool: (state, action) => {
      const { tool } = action.payload;
      if (state.formValue.usedTools.includes(tool)) {
        state.formValue.usedTools = state.formValue.usedTools.filter(
          (prevTool) => prevTool != tool,
        );
      }
    },
  },
});

export const {
  setProjectData,
  setTechnologiesData,
  setFormValue,
  setEditMode,
  setAdmin,
  updateFiled,
  addTool,
  removeTool,
} = projectDetailsSlice.actions;

export default projectDetailsSlice.reducer;
