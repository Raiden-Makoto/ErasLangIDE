const DocumentationPage = () => {
    return (
      <div style={{ backgroundColor: '#000', color: '#fff', minHeight: '100vh', padding: '40px' }}>
        <header style={{ textAlign: 'center', marginBottom: '50px' }}>
          <h1 style={{ color: '#FFD700', fontSize: '3rem' }}>ErasLang v13</h1>
          <p style={{ fontStyle: 'italic', opacity: 0.7 }}>Lyrical Logic. Integer Precision. No "Champagne Problems."</p>
        </header>
  
        <section style={sectionStyle}>
          <h2 style={{ color: '#7FFFD4' }}>1. The Setlist (Entry/Exit)</h2>
          <table style={tableStyle}>
            <tr><th>Instruction</th><th>Description</th></tr>
            <tr><td><code>ARE YOU READY FOR IT?</code></td><td>Main entry point.</td></tr>
            <tr><td><code>LONG LIVE</code></td><td>Terminates the program.</td></tr>
            <tr><td><code>DEAR JOHN</code></td><td>Starts a single-line comment.</td></tr>
          </table>
        </section>
  
        <section style={sectionStyle}>
          <h2 style={{ color: '#fdc0cc' }}>2. The Blank Space (Variables & IO)</h2>
          <table style={tableStyle}>
            <tr><th>Instruction</th><th>Description</th></tr>
            <tr><td><code>BLANK SPACE [name]</code></td><td>Declares a variable (defaults to 0).</td></tr>
            <tr><td><code>YOU BELONG WITH ME [val]</code></td><td>Assigns value to last declared variable.</td></tr>
            <tr><td><code>QUESTION...?</code></td><td>Standard user input (must be an integer).</td></tr>
            <tr><td><code>SPEAK NOW [val]</code></td><td>Prints output to console.</td></tr>
          </table>
        </section>
  
        <section style={sectionStyle}>
          <h2 style={{ color: '#39FF14' }}>3. The Shake It Off Block (Math)</h2>
          <p>You must open a block to manipulate the Accumulator (<code>_acc</code>).</p>
          <table style={tableStyle}>
            <tr><td><code>SHAKE IT OFF [var]</code></td><td><code>_acc = var</code> (Opens block).</td></tr>
            <tr><td><code>MINE [val]</code></td><td><code>_acc += val</code> (Add).</td></tr>
            <tr><td><code>BACK TO DECEMBER [val]</code></td><td><code>_acc -= val</code> (Subtract).</td></tr>
            <tr><td><code>CALL IT WHAT YOU WANT [var]</code></td><td>Saves <code>_acc</code> result and closes block.</td></tr>
          </table>
        </section>
  
        <section style={sectionStyle}>
          <h2 style={{ color: '#b8acd1' }}>4. The Vault (Functions)</h2>
          <table style={tableStyle}>
            <tr><td><code>FROM THE VAULT [name]</code></td><td>Defines a function.</td></tr>
            <tr><td><code>THE STORY OF US [arg]</code></td><td>Defines a parameter.</td></tr>
            <tr><td><code>IMGONNAGETYOUBACK [val]</code></td><td>Return value.</td></tr>
            <tr><td><code>CLEAN</code></td><td>Ends function definition.</td></tr>
            <tr><td><code>PLAY [name]([args])</code></td><td>Calls the function.</td></tr>
          </table>
        </section>
      </div>
    );
  };
  
  // Simple styles for the docs
  const sectionStyle = { marginBottom: '40px', borderLeft: '4px solid #333', paddingLeft: '20px' };
  const tableStyle = { width: '100%', textAlign: 'left', borderCollapse: 'collapse', marginTop: '10px' };