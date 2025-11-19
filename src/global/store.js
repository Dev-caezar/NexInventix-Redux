import { configureStore } from "@reduxjs/toolkit";
import Tunde from "./features";

export const store = configureStore({
  reducer: {
    counter: Tunde,
  },
});
