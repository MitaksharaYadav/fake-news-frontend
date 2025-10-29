import React from "react";

const ResultCard = ({ result }) => {
  if (!result) return null;
  const verdict = result.verdict || "unknown";
  const confidence = Math.round((result.confidence || 0) * 100);
  const explanation = result.explanation || "No explanation provided.";
  const className = verdict === "fake" ? "bg-danger" : verdict === "real" ? "bg-success" : "bg-secondary";

  return (
    <div className={`text-white p-4 rounded-4 shadow animate__animated animate__fadeInUp ${className}`} style={{ maxWidth: 700, margin: "30px auto" }}>
      <h3 className="fw-bold text-center mb-2">
        {verdict === "fake" ? "🚨 Fake News Detected" : verdict === "real" ? "✅ Real News Detected" : "ℹ️ Unknown"}
      </h3>
      <p className="text-center mb-2">Confidence: {confidence}%</p>
      <div style={{ backgroundColor: "rgba(255,255,255,0.15)", padding: 12, borderRadius: 10 }}>
        <strong>Reason:</strong> {explanation}
      </div>
    </div>
  );
};

export default ResultCard;

