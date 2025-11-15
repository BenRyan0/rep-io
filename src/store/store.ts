import { configureStore } from "@reduxjs/toolkit";
import classificationReducer from "./classification/classificationSlice";

export const store = configureStore({
  reducer: {
    classification: classificationReducer,
  },
});

// export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
