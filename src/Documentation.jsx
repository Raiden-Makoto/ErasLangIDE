import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { theme } from './theme';

const headerStyle = {
  backgroundColor: '#000',
  color: '#FFFFFF',
  padding: '12px',
  fontWeight: 'bold',
  textAlign: 'center',
  textTransform: 'uppercase',
  fontFamily: 'cursive'
};

const cellStyleLyric = {
  backgroundColor: '#000',
  color: '#00FF41',
  padding: '12px',
  fontFamily: 'monospace',
  borderTop: '1px solid #222',
  display: 'flex',
  alignItems: 'center'
};

const cellStyleDesc = {
  backgroundColor: '#000',
  color: '#fff',
  padding: '12px',
  borderTop: '1px solid #222',
  display: 'flex',
  alignItems: 'center',
  fontFamily: 'cursive'
};

const DocsTable = ({ items }) => (
  <div style={{
    display: 'grid',
    gridTemplateColumns: '250px 1fr', // Fixes the left column width
    gap: '1px',                      // Creates the "line" effect
    backgroundColor: '#333',         // Border color
    border: '1px solid #333',
    width: '100%',
    marginBottom: '20px'
  }}>
    {/* Header */}
    <div style={headerStyle}>Instruction</div>
    <div style={{ ...headerStyle, textAlign: 'left' }}>Description</div>

    {/* Data Rows */}
    {items.map((item, index) => (
      <React.Fragment key={index}>
        <div style={cellStyleLyric}>{item.lyric}</div>
        <div style={cellStyleDesc}>{item.desc}</div>
      </React.Fragment>
    ))}
  </div>
);

const Documentation = () => {
  const [searchParams] = useSearchParams();
  const themeName = searchParams.get('theme') || localStorage.getItem('eraslang-theme') || 'default';
  const currentTheme = theme[themeName] || theme.default;

  useEffect(() => {
    document.body.style.background = currentTheme.background;
  }, [currentTheme.background]);

  const sectionStyle = { 
    marginBottom: '40px', 
    borderLeft: '4px solid rgba(255, 255, 255, 0.2)', 
    paddingLeft: '20px' 
  };

  return (
    <div style={{ 
      backgroundColor: currentTheme.background, 
      color: '#fff', 
      minHeight: '100vh', 
      padding: '40px',
      transition: 'background-color 0.3s ease'
    }}>
      <header style={{ textAlign: 'center', marginBottom: '50px' }}>
        <h1 style={{ color: '#FFFFFF', fontSize: '3rem', fontFamily: 'cursive' }}>ErasLang v13</h1>
        <p style={{ fontStyle: 'italic', opacity: 0.85, fontFamily: 'cursive' }}>Lyrical Logic. Integer Precision. No "Champagne Problems."</p>
      </header>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>1. The Setlist (Entry/Exit)</h2>
        <DocsTable items={[
          { lyric: 'ARE YOU READY FOR IT?', desc: 'Main entry point - starts main() function.' },
          { lyric: 'LONG LIVE', desc: 'Terminates the program.' }
        ]} />
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontFamily: 'cursive' }}>2. The Blank Space (Variables & IO)</h2>
        <DocsTable items={[
          { lyric: 'BLANK SPACE [name]', desc: 'Declares a variable (defaults to 0).' },
          { lyric: 'YOU BELONG WITH ME [value]', desc: 'Assigns a value to the last declared variable.' },
          { lyric: 'QUESTION...?', desc: 'Keyword for standard user input (must be an integer).' },
          { lyric: 'SPEAK NOW [value]', desc: 'Prints output to console.' }
        ]} />
        <p style={{ fontFamily: 'cursive', marginTop: '15px', opacity: 0.9 }}>
          <strong>Global Constants:</strong> <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px', color: '#00FF41' }}>enchanted = 1</code> (True), <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px', color: '#00FF41' }}>exile = 0</code> (False), <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px', color: '#00FF41' }}>thirteen = 13</code>
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>3. The Shake It Off Block (Math & Logic)</h2>
        <p style={{ fontFamily: 'cursive' }}>You must open a block to manipulate the Accumulator (<code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px', color: '#00FF41' }}>_acc</code>).</p>
        <DocsTable items={[
          { lyric: 'SHAKE IT OFF [var]', desc: '_acc = var (Opens block and loads variable).' },
          { lyric: 'MINE [val]', desc: '_acc += val (Add).' },
          { lyric: 'BACK TO DECEMBER [val]', desc: '_acc -= val (Subtract).' },
          { lyric: 'ME! [val]', desc: '_acc AND val (Logical AND).' },
          { lyric: 'THE 1 [val]', desc: '_acc OR val (Logical OR).' },
          { lyric: 'LOOK WHAT YOU MADE ME DO [val]', desc: 'NOT val (Logical NOT - Prefix).' },
          { lyric: 'STAY STAY STAY [val]', desc: '_acc == val (Comparison - Equality).' },
          { lyric: 'LET\'S GO BATTLE [val]', desc: '_acc > val (Comparison - Greater Than).' },
          { lyric: 'CALL IT WHAT YOU WANT [var]', desc: 'var = _acc (Saves result and closes block).' }
        ]} />
        <p style={{ fontFamily: 'cursive', marginTop: '15px', opacity: 0.9, fontStyle: 'italic' }}>
          <strong>Note:</strong> CALL IT WHAT YOU WANT can be used with or without a variable name. Without variable: assigns result to the variable specified in SHAKE IT OFF. With variable: assigns result to the specified variable.
        </p>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>4. Control Flow - If/Else (The Trouble)</h2>
        <DocsTable items={[
          { lyric: 'I KNEW YOU WERE TROUBLE [var]', desc: 'Begins an if block. Executes if var is non-zero (1).' },
          { lyric: 'YOU\'RE ON YOUR OWN, KID', desc: 'The else branch.' },
          { lyric: 'EXILE', desc: 'Ends the conditional block.' }
        ]} />
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>5. Control Flow - While Loops (The Woods)</h2>
        <DocsTable items={[
          { lyric: 'IS IT OVER NOW? [var]', desc: 'Begins a while loop. Runs while var is non-zero.' },
          { lyric: 'OUT OF THE WOODS', desc: 'Returns to the start of the loop (end of loop block).' },
          { lyric: 'WE ARE NEVER EVER GETTING BACK TOGETHER', desc: 'Break statement.' }
        ]} />
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>6. The Vault (Functions)</h2>
        <DocsTable items={[
          { lyric: 'FROM THE VAULT [name]', desc: 'Defines a function.' },
          { lyric: 'THE STORY OF US [arg]', desc: 'Defines a parameter.' },
          { lyric: 'IMGONNAGETYOUBACK [val]', desc: 'Return value.' },
          { lyric: 'CLEAN', desc: 'Ends function definition.' },
          { lyric: 'PLAY [name]([args])', desc: 'Calls the function.' }
        ]} />
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold', fontFamily: 'cursive' }}>7. Comments</h2>
        <DocsTable items={[
          { lyric: 'DEAR JOHN', desc: 'Starts a single-line comment.' }
        ]} />
      </section>
    </div>
  );
};

export default Documentation;
