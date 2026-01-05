import { useState } from "react";
import "./CSS/styles.css";
import JsonViewer from "./components/JsonViewer";

const initialJson = `{
  "name": "Jenish Patel",
  "active": true,
  "skills": {
    "frontend": ["React", "JavaScript"],
    "backend": [],
    "experience": { "years": 2 }
  }
}`;

export default function App() {
  const [input, setInput] = useState(initialJson);
  const [parsedJson, setParsedJson] = useState(JSON.parse(initialJson));
  const [error, setError] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setInput(value);
    try {
      setParsedJson(JSON.parse(value));
      setError("");
    } catch {
      setError("Invalid JSON");
    }
  };

  const copyJson = () => {
    navigator.clipboard.writeText(
      JSON.stringify(parsedJson, null, 2)
    );
    alert("JSON copied!");
  };

  return (
    <div className="container">
      {/* INPUT */}
      <div className="panel">
        <h3>Input JSON</h3>
        <textarea
          value={input}
          onChange={handleChange}
          className="textarea"
        />
        <button onClick={copyJson} disabled={!!error}>
          Copy JSON
        </button>
        {error && <p className="error">{error}</p>}
      </div>

      {/* OUTPUT */}
      <div className="panel">
        <h3>JSON Viewer</h3>
        {!error && <JsonViewer data={parsedJson} />}
      </div>
    </div>
  );
}
