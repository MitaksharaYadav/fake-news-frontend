import React, { useState, useEffect } from "react";
import Navbar from "./components/Navbar.jsx";
import FakeNewsChecker from "./components/FakeNewsChecker.jsx";
import Mascot from "./components/Mascot.jsx";

function App() {
  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState("en");

  // Toggle dark mode
  useEffect(() => {
    document.body.classList.toggle("dark", darkMode);
  }, [darkMode]);

  return (
    <>
      <Navbar
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        language={language}
        setLanguage={setLanguage}
      />
      <div className="container animate__animated animate__fadeInUp">
        <FakeNewsChecker language={language} />
        <Mascot />
      </div>
    </>
  );
}

export default App;
