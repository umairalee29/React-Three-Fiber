import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
// import App from "./App.tsx";
import { PlannerApp } from "./planner/PlannerApp";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {/* <App /> */}
    <PlannerApp />
  </StrictMode>,
);
