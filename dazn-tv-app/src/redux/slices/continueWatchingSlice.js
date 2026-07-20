import { createSlice } from "@reduxjs/toolkit";

const STORAGE_KEY = "dazn-continue-watching";

const loadFromStorage = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  } catch {
    return [];
  }
};

const initialState = {
  items: loadFromStorage(),
};

const continueWatchingSlice = createSlice({
  name: "continueWatching",
  initialState,
  reducers: {
    addToContinueWatching: (state, action) => {
      const existing = state.items.findIndex(
        (item) => item.id === action.payload.id
      );
      if (existing >= 0) {
        state.items[existing] = {
          ...state.items[existing],
          ...action.payload,
          progress: action.payload.progress || state.items[existing].progress,
        };
      } else {
        state.items.unshift(action.payload);
        if (state.items.length > 20) {
          state.items.pop();
        }
      }
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },

    removeFromContinueWatching: (state, action) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    },

    updateProgress: (state, action) => {
      const item = state.items.find((i) => i.id === action.payload.id);
      if (item) {
        item.progress = action.payload.progress;
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
      }
    },

    clearContinueWatching: (state) => {
      state.items = [];
      localStorage.removeItem(STORAGE_KEY);
    },
  },
});

export const {
  addToContinueWatching,
  removeFromContinueWatching,
  updateProgress,
  clearContinueWatching,
} = continueWatchingSlice.actions;

export default continueWatchingSlice.reducer;