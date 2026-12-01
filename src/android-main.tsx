import "@fontsource/cairo/400.css";
import "@fontsource/cairo/500.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "./styles.css";

import React from "react";
import { createRoot } from "react-dom/client";

import QuizAppFrame from "./components/quiz-app-frame";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element is missing.");
}

createRoot(rootElement).render(
  <React.StrictMode>
    <QuizAppFrame />
  </React.StrictMode>,
);