import React, { useRef } from "react";
import Editor from "@monaco-editor/react";

const ErasEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    // We'll add custom syntax highlighting logic here tomorrow!
  };

  const handleEditorChange = (value) => {
    onChange(value);
  };

  return (
    <div className="editor-container" style={{ border: '1px solid #444', borderRadius: '8px', overflow: 'hidden', width: '100%' }}>
      <Editor
        height="50vh"
        width="100%"
        theme="vs-dark" // The default VS Code Dark theme
        defaultLanguage="python" // Temporary placeholder until we define ErasLang
        defaultValue={value}
        onChange={handleEditorChange}
        onMount={handleEditorDidMount}
        options={{
          fontSize: 16,
          minimap: { enabled: false }, // Keeps the stage clean
          scrollBeyondLastLine: false,
          automaticLayout: true,
        }}
      />
    </div>
  );
};

export default ErasEditor;