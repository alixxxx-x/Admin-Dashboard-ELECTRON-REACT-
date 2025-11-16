import React, { StrictMode } from 'react'; 
import { createRoot } from "react-dom/client";
import './renderer.css';
import App from './App.jsx';
import { BrowserRouter } from "react-router-dom";



       const { ipcRenderer } = require("electron");

const container = document.getElementById("root");
const root = createRoot(container);
root.render(
    <React.StrictMode>
        <BrowserRouter>
        {
            document.addEventListener("DOMContentLoaded", () => {
                document.getElementById("min-btn")?.addEventListener("click", () => {
                    ipcRenderer.send("window-control", "minimize");
                });
                document.getElementById("max-btn")?.addEventListener("click", () => {
                    ipcRenderer.send("window-control", "maximize");
                });
                document.getElementById("close-btn")?.addEventListener("click", () => {
                    ipcRenderer.send("window-control", "close");
                });
            })
        }
            <App />

        </BrowserRouter>
    </React.StrictMode>
);


