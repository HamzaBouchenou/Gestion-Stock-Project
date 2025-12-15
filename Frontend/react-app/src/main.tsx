import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import App from "./App";
import RootLayout from "./layouts/layout"; // <-- IMPORT IT
import "./index.css";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RootLayout>
      <App />
    </RootLayout>
  </StrictMode>
);
