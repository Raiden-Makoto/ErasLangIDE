import React, { useState } from "react";
import ErasEditor from "./erasEditor";

function App() {
  const [code, setCode] = useState('ARE YOU READY FOR IT?\n    SPEAK NOW "Hello Eras Tour"\nLONG LIVE');
  const [output, setOutput] = useState("Terminal ready for performance...");
  const [isLoading, setIsLoading] = useState(false);

  const runPerformance = async () => {
    setIsLoading(true);
    setOutput("Executing...");
    
    try {
      const response = await fetch("/api/perform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code, inputs: [] }),
      });

      const data = await response.json();
      
      if (data.status === "success") {
        setOutput(data.output || "Performance complete with no output.");
      } else {
        setOutput(`❌ Error: ${data.error}`);
      }
    } catch (err) {
      setOutput("💔 Bridge Error: Could not reach the stage.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ padding: "20px", width: "100%", maxWidth: "1600px", margin: "0 auto", fontFamily: "sans-serif", boxSizing: "border-box" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <h1 style={{ color: "white", fontFamily: "cursive" }}>ErasLang IDE</h1>
        <button 
          onClick={runPerformance} 
          disabled={isLoading}
          style={{ padding: "10px 30px", fontSize: "18px", backgroundColor: "#8a2be2", color: "white", fontFamily: "cursive", border: "none", borderRadius: "5px", cursor: "pointer" }}
        >
          {isLoading ? "Performing..." : "PERFORM"}
        </button>
      </header>

      <ErasEditor value={code} onChange={setCode} />

      <div className="terminal" style={{ marginTop: "20px", padding: "15px", backgroundColor: "#1e1e1e", color: "#00ff00", borderRadius: "8px", minHeight: "250px", height: "30vh", whiteSpace: "pre-wrap", fontFamily: "monospace", width: "100%", overflow: "auto" }}>
        {output}
      </div>
    </div>
  );
}

export default App;