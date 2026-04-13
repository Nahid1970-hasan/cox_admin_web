import { createSlice } from "@reduxjs/toolkit";

const userSlice = createSlice({
  name: "user",
  initialState: {
    login: false,
    role: null,
    username: "",
  },
  reducers: {
    setUser(state, action) {
      Object.assign(state, action.payload);
    },
    logout(state) {
      state.login = false;
      state.role = null;
      state.username = "";
    },
  },
});

export const { setUser, logout } = userSlice.actions;
export default userSlice.reducer;
