import React, { useState } from "react";

export default function FakeNewsChecker({ language }) {
  const [text, setText] = useState("");
  const [result, setResult] = useState(null);
  const [history, setHistory] = useState(() =>
    JSON.parse(localStorage.getItem("fakeNewsHistory") || "[]")
  );

  const handleCheck = async () => {
    if (!text.trim()) return;

    // Simulate backend API call
    const fakeProbability = Math.random(); // Replace this with backend call
    const label = fakeProbability > 0.5 ? "Fake" : "Real";

    const newResult = { text, label, date: new Date().toLocaleString() };
    setResult(newResult);
    const updatedHistory = [newResult, ...history];
    setHistory(updatedHistory);
    localStorage.setItem("fakeNewsHistory", JSON.stringify(updatedHistory));
  };

  return (
    <div>
      <h4 className="mb-3">
        {language === "en" ? "Enter a news headline or text:" : "समाचार शीर्षक या पाठ दर्ज करें:"}
      </h4>
      <textarea
        className="form-control mb-3"
        rows="3"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={
          language === "en"
            ? "Type or paste your news article here..."
            : "यहाँ अपना समाचार पाठ दर्ज करें..."
        }
      />
      <button onClick={handleCheck}>
        {language === "en" ? "Check News" : "समाचार जांचें"}
      </button>

      {result && (
        <div className="mt-4">
          <h5>
            {language === "en" ? "Result:" : "परिणाम:"}{" "}
            <span style={{ color: result.label === "Fake" ? "red" : "green" }}>
              {result.label}
            </span>
          </h5>
        </div>
      )}

      {history.length > 0 && (
        <div className="mt-4">
          <h6>{language === "en" ? "History:" : "इतिहास:"}</h6>
          <ul>
            {history.map((item, index) => (
              <li key={index}>
                <b>{item.label}</b> — {item.text.slice(0, 40)}... ({item.date})
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
