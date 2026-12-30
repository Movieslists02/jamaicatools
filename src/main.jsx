import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.jsx";

const root=document.getElementById("root" );
const app = (
  <StrictMode>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </StrictMode>
);
if (root.dataset.prerendered && !window.location.search) {
  hydrateRoot(root, app);
} else {
  // A filtered directory has different initial HTML from its canonical page.
  // Remove the static dynamic metadata before mounting the client version.
  if (root.dataset.prerendered) document.head.querySelectorAll('title, meta[name="description"], meta[name="keywords"], meta[name="robots"], meta[property^="og:"], meta[property^="article:"], meta[name^="twitter:"], link[rel="canonical"], script[type="application/ld+json"]').forEach(node => node.remove());
  createRoot(root).render(app);
}
