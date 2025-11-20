// main.jsx

import { createRoot } from "react-dom/client";
import App from "./App.jsx"; // Change extension from .tsx to .jsx
import "./index.css";

// Remove the non-null assertion operator (!)
const container = document.getElementById("root"); 
createRoot(container).render(<App />); 

// Optional: If you prefer the cleaner single-line style common in newer JS React projects:
// createRoot(document.getElementById("root")).render(<App />);