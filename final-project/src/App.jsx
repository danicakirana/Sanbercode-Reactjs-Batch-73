import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  return (
    <div className="p-10 space-y-4">
      <button className="btn">Normal</button>

      <button className="btn btn-primary">Primary</button>

      <button className="btn btn-secondary">Secondary</button>
    </div>
  );
}

export default App;
