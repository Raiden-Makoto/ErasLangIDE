import React, { useState, useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import ErasEditor from "./erasEditor";
import Documentation from "./Documentation";
import { theme } from "./theme";

function App() {
  const [code, setCode] = useState('ARE YOU READY FOR IT?\n    SPEAK NOW "Hello Eras Tour"\nLONG LIVE');
  const [output, setOutput] = useState("Terminal ready for performance...");
  const [isLoading, setIsLoading] = useState(false);
  const [currentTheme, setCurrentTheme] = useState(() => {
    // Load theme from localStorage on initial render
    const savedTheme = localStorage.getItem('eraslang-theme');
    return savedTheme && theme[savedTheme] ? savedTheme : "default";
  });
  const [showThemeDropdown, setShowThemeDropdown] = useState(false);
  const [userInputs, setUserInputs] = useState("");

  const runPerformance = async () => {
    setIsLoading(true);
    setOutput("Executing...");

    // Convert "13, 22, 1989" -> [13, 22, 1989], or [] if empty
    const parsedInputs = userInputs && userInputs.trim() !== ""
      ? userInputs
          .split(",")
          .map(val => val.trim())
          .filter(val => val !== "" && !isNaN(val)) // Remove empty strings and non-numbers
          .map(Number) // Convert to actual Integers
      : []; // Default to empty array if no input

    try {
      const response = await fetch("/api/perform", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          code, 
          inputs: parsedInputs // Matches the backend requirement
        }),
      });

      // Check if response is OK
      if (!response.ok) {
        let errorMessage = `HTTP Error ${response.status}: `;
        try {
          const errorData = await response.json();
          errorMessage += errorData.error || errorData.message || response.statusText;
        } catch {
          errorMessage += response.statusText || "Unknown error";
        }
        setOutput(`ERROR: ${errorMessage}`);
        setIsLoading(false);
        return;
      }

      const data = await response.json();
      
      if (data.status === "success") {
        setOutput(data.output || "Performance complete with no output.");
      } else {
        // Handle different error types from backend
        const errorMsg = data.error || data.message || "Unknown error occurred";
        const errorDetails = data.details ? `\nDetails: ${data.details}` : "";
        const errorTrace = data.trace ? `\n\nTrace:\n${data.trace}` : "";
        setOutput(`ERROR: ${errorMsg}${errorDetails}${errorTrace}`);
      }
    } catch (err) {
      // Handle network errors, JSON parsing errors, etc.
      if (err instanceof TypeError && err.message.includes('fetch')) {
        setOutput("ERROR: Network Error - Could not connect to the server. Please check your connection.");
      } else if (err instanceof SyntaxError) {
        setOutput("ERROR: Parse Error - Invalid response from server. Please try again.");
      } else {
        setOutput(`ERROR: Unexpected Error - ${err.message || "An unexpected error occurred. Please try again."}`);
      }
    } finally {
      setIsLoading(false);
    }
  };

  const saveToFile = () => {
    const blob = new Blob([code], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'main.eras';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const currentThemeObj = theme[currentTheme];
  
  // Update body background when theme changes and persist to localStorage
  useEffect(() => {
    document.body.style.background = theme[currentTheme].background;
    localStorage.setItem('eraslang-theme', currentTheme);
  }, [currentTheme]);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showThemeDropdown && !event.target.closest('[data-theme-dropdown]')) {
        setShowThemeDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showThemeDropdown]);

  const IDE = () => (
    <div style={{ padding: "20px", width: "100%", maxWidth: "1600px", margin: "0 auto", fontFamily: "sans-serif", boxSizing: "border-box" }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "10px" }}>
        <h1 style={{ color: "white", fontFamily: "cursive" }}>ErasLang IDE</h1>
        <div style={{ display: "flex", gap: "10px", alignItems: "center", position: "relative" }}>
          <button 
            onClick={() => window.open(`/docs?theme=${currentTheme}`, '_blank')}
            style={{
              padding: '10px 20px',
              backgroundColor: currentThemeObj.buttonColor,
              color: 'white',
              fontWeight: 'bold',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontFamily: 'cursive'
            }}
          >
            VIEW DOCUMENTATION
          </button>
          <button 
            onClick={runPerformance} 
            disabled={isLoading}
            style={{ padding: "10px 30px", fontSize: "18px", backgroundColor: currentThemeObj.buttonColor, color: "white", fontFamily: "cursive", border: "none", borderRadius: "5px", cursor: "pointer" }}
          >
            {isLoading ? "Performing..." : "PERFORM"}
          </button>
          <button 
            onClick={saveToFile}
            onMouseEnter={(e) => {
              e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.5)";
            }}
            onMouseLeave={(e) => {
              e.target.style.backgroundColor = "transparent";
              e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
            }}
            style={{ 
              padding: "10px", 
              backgroundColor: "transparent", 
              border: "1px solid rgba(255, 255, 255, 0.3)", 
              borderRadius: "5px", 
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all 0.2s ease"
            }}
            title="Save to .eras file"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path>
              <polyline points="17 21 17 13 7 13 7 21"></polyline>
              <polyline points="7 3 7 8 15 8"></polyline>
            </svg>
          </button>
          <div style={{ position: "relative" }} data-theme-dropdown>
            <button
              onClick={() => setShowThemeDropdown(!showThemeDropdown)}
              onMouseEnter={(e) => {
                e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                e.target.style.borderColor = "rgba(255, 255, 255, 0.5)";
              }}
              onMouseLeave={(e) => {
                e.target.style.backgroundColor = "transparent";
                e.target.style.borderColor = "rgba(255, 255, 255, 0.3)";
              }}
              style={{ 
                padding: "10px", 
                backgroundColor: "transparent", 
                border: "1px solid rgba(255, 255, 255, 0.3)", 
                borderRadius: "5px", 
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                transition: "all 0.2s ease"
              }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M12 1v6m0 6v6M5.64 5.64l4.24 4.24m4.24 4.24l4.24 4.24M1 12h6m6 0h6M5.64 18.36l4.24-4.24m4.24-4.24l4.24-4.24"></path>
              </svg>
            </button>
            {showThemeDropdown && (
              <div style={{
                position: "absolute",
                right: 0,
                top: "100%",
                marginTop: "8px",
                backgroundColor: "rgba(30, 30, 30, 0.98)",
                backdropFilter: "blur(10px)",
                border: "1px solid rgba(255, 255, 255, 0.2)",
                borderRadius: "8px",
                padding: "8px 0",
                minWidth: "150px",
                maxHeight: "250px",
                boxShadow: "0 8px 32px rgba(0, 0, 0, 0.5), 0 0 0 1px rgba(255, 255, 255, 0.1)",
                zIndex: 1000,
                overflowY: "auto",
                overflowX: "hidden"
              }}>
                {Object.keys(theme).map((themeName, index) => (
                  <React.Fragment key={themeName}>
                    <button
                      onClick={() => {
                        setCurrentTheme(themeName);
                        setShowThemeDropdown(false);
                      }}
                      onMouseEnter={(e) => {
                        if (currentTheme !== themeName) {
                          e.target.style.backgroundColor = "rgba(255, 255, 255, 0.1)";
                        }
                      }}
                      onMouseLeave={(e) => {
                        if (currentTheme !== themeName) {
                          e.target.style.backgroundColor = "transparent";
                        }
                      }}
                      style={{
                        width: "100%",
                        padding: "12px 20px",
                        backgroundColor: currentTheme === themeName ? "rgba(255, 255, 255, 0.15)" : "transparent",
                        color: "white",
                        border: "none",
                        cursor: "pointer",
                        textAlign: "left",
                        fontFamily: "sans-serif",
                        fontSize: "14px",
                        textTransform: "capitalize",
                        transition: "all 0.2s ease",
                        display: "flex",
                        alignItems: "center",
                        gap: "10px"
                      }}
                    >
                      <div style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "50%",
                        backgroundColor: theme[themeName].background,
                        border: "1px solid rgba(255, 255, 255, 0.3)",
                        flexShrink: 0
                      }}></div>
                      <span>{themeName}</span>
                      {currentTheme === themeName && (
                        <span style={{ marginLeft: "auto", fontSize: "12px" }}>✓</span>
                      )}
                    </button>
                    {index < Object.keys(theme).length - 1 && (
                      <div style={{
                        height: "1px",
                        backgroundColor: "rgba(255, 255, 255, 0.1)",
                        margin: "4px 0"
                      }}></div>
                    )}
                  </React.Fragment>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <ErasEditor value={code} onChange={setCode} />

      <div style={{ marginBottom: '10px', marginTop: '20px' }}>
        <label style={{ color: '#FFFFFF', display: 'block', marginBottom: '5px', fontFamily: '"Courier New", Courier, monospace', fontWeight: 'bold' }}>
          INPUTS (Comma separated integers for QUESTION...?):
        </label>
        <input 
          type="text" 
          value={userInputs}
          onChange={(e) => setUserInputs(e.target.value)}
          placeholder="e.g. 13, 22, 89"
          className="inputs-field"
          style={{
            width: '100%',
            padding: '10px',
            backgroundColor: 'rgba(0,0,0,0.5)',
            color: '#00FF41',
            border: '1px solid #333',
            borderRadius: '4px',
            fontFamily: '"Courier New", Courier, monospace',
            fontWeight: 'bold'
          }}
        />
        <div style={{ 
          color: '#FFFFFF', 
          fontSize: '14px', 
          marginTop: '5px', 
          fontFamily: '"Courier New", Courier, monospace',
          fontStyle: 'italic',
          fontWeight: 'bold'
        }}>
          Tip: Every "QUESTION...?" in your code needs one number in the box above.
        </div>
      </div>

      <div className="terminal-container" style={{
        marginTop: '20px',
        backgroundColor: '#000000',
        border: '2px solid #333',
        borderRadius: '4px',
        padding: '10px',
        fontFamily: '"Courier New", Courier, monospace',
        minHeight: '250px',
        height: '30vh',
        overflow: 'auto'
      }}>
        <div style={{ color: '#00FF41', marginBottom: '5px' }}>&gt; OUTPUT:</div>
        <pre style={{ 
          color: '#00FF41', 
          margin: 0, 
          whiteSpace: 'pre-wrap', 
          fontSize: '14px' 
        }}>
          {output || "Waiting for performance..."}
        </pre>
      </div>
    </div>
  );

  return (
    <Routes>
      <Route path="/" element={<IDE />} />
      <Route path="/docs" element={<Documentation />} />
    </Routes>
  );
}

export default App;