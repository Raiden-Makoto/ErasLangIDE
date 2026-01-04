import React, { useRef } from "react";
import Editor from "@monaco-editor/react";

const ErasEditor = ({ value, onChange }) => {
  const editorRef = useRef(null);

  const handleEditorChange = (value) => {
    onChange(value);
  };

  const registerAutocomplete = (monaco) => {
    monaco.languages.registerCompletionItemProvider('eraslang', {
      provideCompletionItems: (model, position) => {
        const suggestions = [
          // 1. Structural Keywords
          {
            label: 'ARE YOU READY FOR IT?',
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: 'ARE YOU READY FOR IT?',
            detail: 'Main Entry Point'
          },
          {
            label: 'LONG LIVE',
            kind: monaco.languages.CompletionItemKind.Keyword,
            insertText: 'LONG LIVE',
            detail: 'Program Terminator'
          },

          // 2. IO & Variables
          {
            label: 'QUESTION...?',
            kind: monaco.languages.CompletionItemKind.Field,
            insertText: 'QUESTION...?',
            detail: 'User Input (Integer)'
          },
          {
            label: 'SPEAK NOW',
            kind: monaco.languages.CompletionItemKind.Function,
            insertText: 'SPEAK NOW ${1:value}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: 'Print to Console'
          },

          // 3. Math Blocks (Shake It Off)
          {
            label: 'SHAKE IT OFF',
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: [
              'SHAKE IT OFF ${1:variable}',
              '\t${2:MINE} ${3:value}',
              'CALL IT WHAT YOU WANT ${4:result}'
            ].join('\n'),
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: 'Math/Logic Block'
          },

          // 4. Control Flow - While Loop
          {
            label: 'IS IT OVER NOW?',
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: [
              'IS IT OVER NOW? ${1:condition}',
              '\t${2:// loop body}',
              'OUT OF THE WOODS'
            ].join('\n'),
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: 'While Loop'
          },

          // 5. The Vault (Functions)
          {
            label: 'FROM THE VAULT',
            kind: monaco.languages.CompletionItemKind.Snippet,
            insertText: [
              'FROM THE VAULT ${1:function_name}',
              '\tTHE STORY OF US ${2:param1}',
              '\t${3:// logic}',
              '\tIMGONNAGETYOUBACK ${4:result}',
              'CLEAN'
            ].join('\n'),
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet,
            detail: 'Function Definition'
          },

          // 6. Constants
          { label: 'thirteen', kind: monaco.languages.CompletionItemKind.Constant, insertText: 'thirteen' },
          { label: 'enchanted', kind: monaco.languages.CompletionItemKind.Constant, insertText: 'enchanted' },
          { label: 'exile', kind: monaco.languages.CompletionItemKind.Constant, insertText: 'exile' },

          // 7. Comments
          {
            label: 'DEAR JOHN',
            kind: monaco.languages.CompletionItemKind.Comment,
            insertText: 'DEAR JOHN: ${1:comment_text}',
            insertTextRules: monaco.languages.CompletionItemInsertTextRule.InsertAsSnippet
          }
        ];
        return { suggestions: suggestions };
      }
    });
  };

  const handleEditorWillMount = (monaco) => {
    // 1. Register the language ID
    monaco.languages.register({ id: 'eraslang' });

    // 2. Define the Tokenizer (Monarch)
    monaco.languages.setMonarchTokensProvider('eraslang', {
      tokenizer: {
        root: [
          // 1. The Setlist (Entry/Exit)
          [/ARE YOU READY FOR IT\?/, 'keyword.control.start'],
          [/LONG LIVE/, 'keyword.control.end'],

          // 2. The Blank Space (Variables & IO)
          [/BLANK SPACE/, 'keyword.declaration'],
          [/YOU BELONG WITH ME/, 'keyword.assignment'],
          [/QUESTION\.\.\.\?/, 'keyword.function.input'],
          [/SPEAK NOW/, 'keyword.function.print'],

          // 3. Control Flow (Trouble & The Woods)
          [/I KNEW YOU WERE TROUBLE/, 'keyword.control.if'],
          [/YOU'RE ON YOUR OWN, KID/, 'keyword.control.else'],
          [/EXILE/, 'keyword.control.if-end'],
          [/IS IT OVER NOW\?/, 'keyword.control.while'],
          [/OUT OF THE WOODS/, 'keyword.control.while-end'],
          [/WE ARE NEVER EVER GETTING BACK TOGETHER/, 'keyword.control.break'],

          // 4. The "Shake It Off" Block (Math & Logic)
          [/SHAKE IT OFF/, 'keyword.operator.block-start'],
          [/MINE/, 'keyword.operator.add'],
          [/BACK TO DECEMBER/, 'keyword.operator.sub'],
          [/ME!/, 'keyword.operator.and'],
          [/THE 1/, 'keyword.operator.or'],
          [/LOOK WHAT YOU MADE ME DO/, 'keyword.operator.not'],
          [/STAY STAY STAY/, 'keyword.operator.eq'],
          [/LET'S GO BATTLE/, 'keyword.operator.gt'],
          [/CALL IT WHAT YOU WANT/, 'keyword.operator.block-end'],

          // 5. The Vault (Functions)
          [/FROM THE VAULT/, 'keyword.function.declaration'],
          [/THE STORY OF US/, 'keyword.function.parameter'],
          [/IMGONNAGETYOUBACK/, 'keyword.function.return'],
          [/CLEAN/, 'keyword.function.declaration-end'],
          [/PLAY(?=\s+\w+\()/, 'keyword.function.call'],

          // 6. Global Constants
          [/\b(enchanted|exile|thirteen)\b/, 'variable.constant'],

          // 7. Standard Literals & Whitespace
          [/"[^"]*"/, 'string'],
          [/\d+/, 'number'],
          { include: '@whitespace' },
        ],
        whitespace: [
          [/[ \t\r\n]+/, 'white'],
          [/\/\*/, 'comment', '@comment'],
          [/\/\/.*$/, 'comment'],
        ],
        comment: [
          [/[^\/*]+/, 'comment'],
          [/\*\//, 'comment', '@pop'],
          [/[\/*]/, 'comment']
        ],
      },
    });

    // 3. Register autocomplete
    registerAutocomplete(monaco);
  };

  const handleEditorDidMount = (editor, monaco) => {
    editorRef.current = editor;
    // Customize theme for semi-transparent background
    monaco.editor.defineTheme('eras-dark', {
      base: 'vs-dark',
      inherit: true,
      rules: [
        // 1. Structural Anchors (White/Bold)
        { token: 'keyword.control.start', foreground: 'FFFFFF', fontStyle: 'bold' },
        { token: 'keyword.control.end', foreground: 'FFFFFF', fontStyle: 'bold' },
        { token: 'keyword.function.declaration', foreground: 'FFFFFF', fontStyle: 'bold' },
        { token: 'keyword.function.declaration-end', foreground: 'FFFFFF', fontStyle: 'bold' },

        // 2. The Trouble (High-Saturate Red)
        { token: 'keyword.control.if', foreground: 'FF0033', fontStyle: 'bold' },
        { token: 'keyword.control.if-end', foreground: 'FF0033' },
        { token: 'keyword.control.else', foreground: 'FF8C00' }, // Dark Orange

        // 3. The Woods (Neon Cyan)
        { token: 'keyword.control.while', foreground: '00F5FF', fontStyle: 'bold' },
        { token: 'keyword.control.while-end', foreground: '00F5FF' },
        { token: 'keyword.control.break', foreground: 'FFD700' },

        // 4. Math & Logic Blocks (Vivid Green)
        { token: 'keyword.operator.block-start', foreground: '00FF41', fontStyle: 'bold' },
        { token: 'keyword.operator.block-end', foreground: '00FF41', fontStyle: 'bold' },
        { token: 'keyword.operator.add', foreground: '00FF41' },
        { token: 'keyword.operator.sub', foreground: '00FF41' },
        { token: 'keyword.operator.eq', foreground: '00FF41' },
        { token: 'keyword.operator.gt', foreground: 'FF6B35', fontStyle: 'bold' }, // Orange-red for comparison >

        // 5. Variables & Constants
        { token: 'variable.constant', foreground: 'FFD700', fontStyle: 'italic' },
        { token: 'keyword.declaration', foreground: 'E066FF' }, // Bright Orchid
        { token: 'keyword.assignment', foreground: 'E066FF' },

        // 6. Literals
        { token: 'string', foreground: 'FFFFFF', fontStyle: 'italic' },
        { token: 'number', foreground: '7BC8F6' },
      ],
      colors: {
        'editor.background': '#1e1e1e4D', // 30% alpha for transparency
      }
    });
    monaco.editor.setTheme('eras-dark');
  };

  return (
    <div className="editor-container monaco-editor-container" style={{ overflow: 'hidden', width: '100%' }}>
      <Editor
        height="50vh"
        width="100%"
        theme="eras-dark"
        defaultLanguage="eraslang"
        defaultValue={value}
        onChange={handleEditorChange}
        beforeMount={handleEditorWillMount}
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