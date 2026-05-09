import { createRoot } from "react-dom/client";
import React from "react";
import App from "./App.tsx";
import "./index.css";
// Usunięto import BrowserRouter. Router musi być wewnątrz App.tsx lub jednego pliku
// startowego, ale nie w obu miejscach.
// import { BrowserRouter } from "react-router-dom";

// Upewniamy się, że element 'root' istnieje
const container = document.getElementById("root");
if (!container) {
  throw new Error("Element z ID 'root' nie został znaleziony w dokumencie.");
}

// Używamy createRoot
createRoot(container).render(
  // Dodanie StrictMode: pomaga wykrywać potencjalne błędy i przestarzałe API
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
