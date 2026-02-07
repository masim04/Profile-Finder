import { configureStore } from "@reduxjs/toolkit";
import githubReducer from "../features/github/githubSlice";
import { githubApi } from "../features/github/githubApi";

export const store = configureStore({
  reducer: {
    github: githubReducer,
    [githubApi.reducerPath]: githubApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(githubApi.middleware),
});
