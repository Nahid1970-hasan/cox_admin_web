import { createSlice } from "@reduxjs/toolkit";

const defaultHeader = {
  title: "",
  button: false,
  buttonText: "Add New",
  buttonIcon: null,
};

const pageSlice = createSlice({
  name: "page",
  initialState: { ...defaultHeader },
  reducers: {
    loadPage(state, action) {
      const p = action.payload ?? {};
      state.title = p.title ?? "";
      state.button = p.button === true;
      state.buttonText = p.buttonText ?? "Add New";
      state.buttonIcon = p.buttonIcon ?? null;
    },
    resetPageHeader() {
      return { ...defaultHeader };
    },
  },
});

export const { loadPage, resetPageHeader } = pageSlice.actions;
export default pageSlice.reducer;
