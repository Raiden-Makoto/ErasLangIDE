import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { theme } from './theme';

const Documentation = () => {
  const [searchParams] = useSearchParams();
  const themeName = searchParams.get('theme') || 'default';
  const currentTheme = theme[themeName] || theme.default;

  useEffect(() => {
    document.body.style.background = currentTheme.background;
  }, [currentTheme.background]);

  const sectionStyle = { 
    marginBottom: '40px', 
    borderLeft: '4px solid rgba(255, 255, 255, 0.2)', 
    paddingLeft: '20px' 
  };
  
  const tableStyle = { 
    width: '100%', 
    textAlign: 'left', 
    borderCollapse: 'collapse', 
    marginTop: '10px',
    color: '#fff'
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
        <h1 style={{ color: '#FFD700', fontSize: '3rem', fontFamily: 'cursive' }}>ErasLang v13</h1>
        <p style={{ fontStyle: 'italic', opacity: 0.7 }}>Lyrical Logic. Integer Precision. No "Champagne Problems."</p>
      </header>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold' }}>1. The Setlist (Entry/Exit)</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ padding: '10px', borderBottom: '2px solid rgba(255,255,255,0.3)' }}>Instruction</th>
              <th style={{ padding: '10px', borderBottom: '2px solid rgba(255,255,255,0.3)' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>ARE YOU READY FOR IT?</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Main entry point.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>LONG LIVE</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Terminates the program.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>DEAR JOHN</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Starts a single-line comment.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#E066FF' }}>2. The Blank Space (Variables & IO)</h2>
        <table style={tableStyle}>
          <thead>
            <tr>
              <th style={{ padding: '10px', borderBottom: '2px solid rgba(255,255,255,0.3)' }}>Instruction</th>
              <th style={{ padding: '10px', borderBottom: '2px solid rgba(255,255,255,0.3)' }}>Description</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>BLANK SPACE [name]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Declares a variable (defaults to 0).</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>YOU BELONG WITH ME [val]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Assigns value to last declared variable.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>QUESTION...?</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Standard user input (must be an integer).</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>SPEAK NOW [val]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Prints output to console.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#00FF41', fontWeight: 'bold' }}>3. The Shake It Off Block (Math)</h2>
        <p>You must open a block to manipulate the Accumulator (<code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>_acc</code>).</p>
        <table style={tableStyle}>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>SHAKE IT OFF [var]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>_acc = var</code> (Opens block).
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>MINE [val]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>_acc += val</code> (Add).
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>BACK TO DECEMBER [val]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>_acc -= val</code> (Subtract).
              </td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>CALL IT WHAT YOU WANT [var]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Saves <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>_acc</code> result and closes block.</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section style={sectionStyle}>
        <h2 style={{ color: '#FFFFFF', fontWeight: 'bold' }}>4. The Vault (Functions)</h2>
        <table style={tableStyle}>
          <tbody>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>FROM THE VAULT [name]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Defines a function.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>THE STORY OF US [arg]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Defines a parameter.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>IMGONNAGETYOUBACK [val]</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Return value.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>CLEAN</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Ends function definition.</td>
            </tr>
            <tr>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                <code style={{ backgroundColor: 'rgba(0,0,0,0.3)', padding: '2px 6px', borderRadius: '3px' }}>PLAY [name]([args])</code>
              </td>
              <td style={{ padding: '10px', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>Calls the function.</td>
            </tr>
          </tbody>
        </table>
      </section>
    </div>
  );
};

export default Documentation;
