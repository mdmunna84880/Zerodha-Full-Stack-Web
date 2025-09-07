import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { BrowserRouter} from "react-router-dom";
import "./index.css";
import Home from "./components/Home.jsx";


createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <Home/>
    </BrowserRouter>
  </StrictMode>
);
