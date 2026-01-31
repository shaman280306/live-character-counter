import { useState } from "react";
import "./index.css";

export default function App() {
  const [text, setText] = useState("");
  const maxLimit = 200;

  const remaining = maxLimit - text.length;

  const getColor = () => {
    if (remaining <= 20) return "red";
    if (remaining <= 50) return "orange";
    return "green";
  };

  return (
    <div className="container">
      <h1>Live Character Counter</h1>

      <textarea
        placeholder="Start typing here..."
        value={text}
        onChange={(e) => setText(e.target.value)}
        maxLength={maxLimit}
      />

      <div className="counter" style={{ color: getColor() }}>
        {remaining} characters remaining
      </div>
    </div>
  );
}
