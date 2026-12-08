import "@fontsource/cairo/400.css";
import "@fontsource/cairo/500.css";
import "@fontsource/cairo/600.css";
import "@fontsource/cairo/700.css";
import "./styles.css";

import { App } from "@capacitor/app";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import QuizAppFrame from "./components/quiz-app-frame";

let lastBackPress = 0;

App.addListener("backButton", () => {
  // 1. Kay9elleb 3la l-button dyal "العودة للرئيسية" aw ay button dyal rjo3 bayn f chacha
  const buttons = Array.from(document.querySelectorAll<HTMLElement>("button, [role='button']"));
  const inAppBackBtn = buttons.find((btn) => {
    if (btn.offsetParent === null) return false; // kaytjahel l-azrar l-mkhfiya
    const text = (btn.innerText || btn.getAttribute("aria-label") || "").trim();
    return (
      btn.hasAttribute("data-back-button") ||
      text.includes("العودة") ||
      text.includes("رجوع") ||
      text.includes("السابق") ||
      /^(Back|Return)$/i.test(text)
    );
  });

  // Ila l9ah (bhal "العودة للرئيسية"), kaywrek 3lih bhal ila wrekti b sb3ek
  if (inAppBackBtn) {
    inAppBackBtn.click();
    return;
  }

  // 2. Ila kenti f chacha ra2isiya (ma kaynch button dyal rjo3), kaytleb daghta tanya bach ykhrej
  const now = Date.now();
  if (now - lastBackPress < 2000) {
    App.exitApp();
  } else {
    lastBackPress = now;
    const toast = document.createElement("div");
    toast.textContent = "اضغط مرة أخرى للخروج من التطبيق";
    Object.assign(toast.style, {
      position: "fixed",
      bottom: "80px",
      left: "50%",
      transform: "translateX(-50%)",
      background: "rgba(15, 23, 42, 0.95)",
      color: "#fff",
      padding: "10px 18px",
      borderRadius: "999px",
      fontSize: "14px",
      zIndex: "99999",
      fontFamily: "Cairo, sans-serif",
      border: "1px solid rgba(255,255,255,0.15)",
    });
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2000);
  }
});

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("The application root element is missing.");
}

createRoot(rootElement).render(
  <StrictMode>
    <QuizAppFrame />
  </StrictMode>,
);