import { configureStore } from "@reduxjs/toolkit";
import appReducer from "./slices/appSlice";
import continueWatchingReducer from "./slices/continueWatchingSlice";

export const store = configureStore({
  reducer: {
    app: appReducer,
    continueWatching: continueWatchingReducer,
  },
});