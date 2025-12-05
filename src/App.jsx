import React from "react";
import Home from "./pages/Home";
import { RouterProvider } from "react-router-dom";
import { routes } from "./routes/Router";

const App = () => {
  return <RouterProvider router={routes} />;
};

export default App;
