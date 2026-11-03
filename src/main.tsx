// import React from "react";
import ReactDOM from "react-dom/client";
import "./globals.css";
import App from "./App";
import { HashRouter } from "react-router-dom";

// Analítica opcional (Umami): solo se carga si VITE_UMAMI_WEBSITE_ID está definido en el entorno.
const umamiId = import.meta.env.VITE_UMAMI_WEBSITE_ID;
if (umamiId) {
  const s = document.createElement("script");
  s.defer = true;
  s.src = import.meta.env.VITE_UMAMI_SRC || "https://cloud.umami.is/script.js";
  s.dataset.websiteId = umamiId;
  document.head.appendChild(s);
}

ReactDOM.createRoot(document.getElementById("root")!).render(
    <HashRouter>
      <App />
    </HashRouter>
);
