import React, { useRef } from "react";
import Editor from "@monaco-editor/react";

const ErasEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  const handleEditorChange = (value) => {
    onChange(value);
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    // Customize theme for semi-transparent background
    monaco.editor.defineTheme('eras-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [],
      colors: {
        'editor.background': '#1e1e1e4D', // 30% alpha for transparency
      }
    });
    monaco.editor.setTheme('eras-dark');
  };

  return (
    <div className="editor-container" style={{ border: '1px solid #444', borderRadius: '8px', overflow: 'hidden', width: '100%', backgroundColor: 'rgba(30, 30, 30, 0.7)' }}>
      <Editor
        height="50vh"
        width="100%"
        theme="eras-dark"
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