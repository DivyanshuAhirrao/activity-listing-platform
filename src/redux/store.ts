import { configureStore } from "@reduxjs/toolkit";
import activitiesReducer from "./activitiesSlice";

export const store = configureStore({
  reducer: {
    activities: activitiesReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
