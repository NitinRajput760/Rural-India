import React from "react"
import ReactDOM from "react-dom/client"
import App from "./App"
import "./index.css"

// Register PWA service worker for offline catalogue caching & installability
if (
  typeof window !== "undefined" &&
  "serviceWorker" in navigator &&
  !import.meta.env.DEV
) {
  window.addEventListener("load", () => {
    navigator.serviceWorker
      .register("/sw.js")
      .then((reg) => {
        console.log("[CURIO PWA] Service Worker registered:", reg.scope)
      })
      .catch((err) => {
        console.warn("[CURIO PWA] Service Worker registration failed:", err)
      })
  })
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
