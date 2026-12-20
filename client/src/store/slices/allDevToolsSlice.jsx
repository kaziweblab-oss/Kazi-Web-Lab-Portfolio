import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { fetchAllDevTools } from "../../services/api";

export const getAllDevTools = createAsyncThunk(
  "devTools/getAllDevTools",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetchAllDevTools();
      return response.data;
    } catch (error) {
      if (error.response?.status === 500) {
        return rejectWithValue(error.message || "Server Error.");
      } else if (error.response?.status === 404) {
        return rejectWithValue("Dev Tools API Not Found.");
      } else {
        return rejectWithValue(error.message || "Something Went Wrong.");
      }
    }
  },
);

const allDevToolsSlice = createSlice({
  name: "allDevTools",
  initialState: {
    data: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(getAllDevTools.pending, (state) => {
        state.data = [];
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllDevTools.fulfilled, (state, action) => {
        state.data = action.payload;
        state.loading = false;
        state.error = null;
      })
      .addCase(getAllDevTools.rejected, (state, action) => {
        state.data = [];
        state.loading = false;
        state.error = action.payload;
      });
  },
});
export default allDevToolsSlice.reducer;
