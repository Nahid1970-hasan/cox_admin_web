import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { socket } from "../../utils/socket";

const initialState = {
  publicMenu: [],
  status: "idle",
  error: null,
};

export const loadPublicData = createAsyncThunk(
  "publicData/load",
  async () => {
    try {
      const res = await socket.post({
        data: { action: "public_menu" },
      });
      const menu = res?.data?.publicMenu ?? res?.publicMenu;
      return Array.isArray(menu) ? menu : [];
    } catch {
      return [];
    }
  }
);

const publicDataSlice = createSlice({
  name: "publicData",
  initialState,
  reducers: {
    setPublicMenu(state, action) {
      state.publicMenu = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadPublicData.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })
      .addCase(loadPublicData.fulfilled, (state, action) => {
        state.status = "succeeded";
        state.publicMenu = action.payload;
      })
      .addCase(loadPublicData.rejected, (state, action) => {
        state.status = "failed";
        state.error = action.error?.message ?? "error";
      });
  },
});

export const { setPublicMenu } = publicDataSlice.actions;
export default publicDataSlice.reducer;
