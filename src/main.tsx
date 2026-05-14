import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";

// createRoot : تحدد اين سنبني
// render : ماذا ستبني ثم تنفذ البناء
const myRoot = createRoot(document.getElementById("root")!);
myRoot.render(
    <StrictMode>
        <App />
    </StrictMode>,
);
