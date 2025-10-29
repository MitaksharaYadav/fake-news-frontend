import React from "react";
import { FaMoon, FaSun, FaLanguage } from "react-icons/fa";

export default function Navbar({ darkMode, setDarkMode, language, setLanguage }) {
  return (
    <nav className="d-flex justify-content-between align-items-center p-3 bg-dark text-white">
      <h3 className="m-0">📰 Fake News Detector</h3>
      <div>
        <button
          className="btn btn-sm btn-light mx-2"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? <FaSun /> : <FaMoon />}
        </button>
        <button
          className="btn btn-sm btn-light"
          onClick={() => setLanguage(language === "en" ? "hi" : "en")}
        >
          <FaLanguage /> {language === "en" ? "EN" : "हिं"}
        </button>
      </div>
    </nav>
  );
}
