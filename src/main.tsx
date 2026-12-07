import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { About } from "./pages/About";
import { NotFound } from "./pages/NotFound";
import { createBrowserRouter } from "react-router";
import { RouterProvider } from "react-router/dom";
import { Recipes } from "./pages/Recipes";
import { Layout } from "./components/Layout";
import { RecipeDetail } from "./pages/RecipeDetail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Recipes },
      { path: "uppskrift/:id", Component: RecipeDetail },
      { path: "um-okkur", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);
