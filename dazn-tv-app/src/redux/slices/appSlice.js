import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  theme: "dark",
  language: "en",
  isSidebarOpen: false,
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    toggleSidebar: (state) => {
      state.isSidebarOpen = !state.isSidebarOpen;
    },

    setTheme: (state, action) => {
      state.theme = action.payload;
    },

    setLanguage: (state, action) => {
      state.language = action.payload;
    },
  },
});

export const { toggleSidebar, setTheme, setLanguage } = appSlice.actions;

export default appSlice.reducer;