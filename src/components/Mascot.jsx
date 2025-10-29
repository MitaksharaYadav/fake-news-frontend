import React from "react";
import mascotImage from "../assets/newspaper-mascot.jpg"; 

export default function Mascot() {
  return (
    <div className="mascot animate__animated animate__pulse animate__infinite">
      <img src={mascotImage} alt="Mascot" />
      <p className="mt-2">Keeping News Honest 🕵️‍♂️</p>
    </div>
  );
}
