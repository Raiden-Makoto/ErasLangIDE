import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [apiResponse, setApiResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [performResponse, setPerformResponse] = useState(null)
  const [performLoading, setPerformLoading] = useState(false)
  const [performError, setPerformError] = useState(null)

  const testFetch = async () => {
    setLoading(true)
    setError(null)
    setApiResponse(null)
    
    try {
      const response = await fetch('/api/hello')
      const data = await response.json()
      setApiResponse(data)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const testPerform = async () => {
    setPerformLoading(true)
    setPerformError(null)
    setPerformResponse(null)
    
    try {
      const payload = {
        code: "ARE YOU READY FOR IT?\n    SPEAK NOW \"Hello World\"\nLONG LIVE",
        inputs: []
      }
      
      const response = await fetch('/api/perform', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      
      const data = await response.json()
      setPerformResponse(data)
      
      if (!response.ok) {
        setPerformError(`HTTP ${response.status}: ${data.error || 'Unknown error'}`)
      }
    } catch (err) {
      setPerformError(err.message)
    } finally {
      setPerformLoading(false)
    }
  }

  return (
    <div className="app">
      <h1>React App</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
        
        <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.2)' }}>
          <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>API Tests</h2>
          
          <div style={{ marginBottom: '2rem' }}>
            <button onClick={testFetch} disabled={loading} style={{ marginRight: '1rem' }}>
              {loading ? 'Loading...' : 'Test /api/hello'}
            </button>
            
            {error && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,0,0,0.2)', borderRadius: '4px' }}>
                <strong>Error:</strong> {error}
              </div>
            )}
            
            {apiResponse && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,255,0,0.1)', borderRadius: '4px', textAlign: 'left' }}>
                <strong>Response:</strong>
                <pre style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {JSON.stringify(apiResponse, null, 2)}
                </pre>
              </div>
            )}
          </div>

          <div style={{ paddingTop: '1rem', borderTop: '1px solid rgba(255,255,255,0.1)' }}>
            <h3 style={{ marginBottom: '1rem', fontSize: '1.2rem' }}>Perform API Test</h3>
            <button onClick={testPerform} disabled={performLoading}>
              {performLoading ? 'Loading...' : 'Test /api/perform'}
            </button>
            
            {performError && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(255,0,0,0.2)', borderRadius: '4px' }}>
                <strong>Error:</strong> {performError}
              </div>
            )}
            
            {performResponse && (
              <div style={{ marginTop: '1rem', padding: '1rem', background: 'rgba(0,255,0,0.1)', borderRadius: '4px', textAlign: 'left' }}>
                <strong>Response:</strong>
                <pre style={{ marginTop: '0.5rem', whiteSpace: 'pre-wrap', wordBreak: 'break-word' }}>
                  {JSON.stringify(performResponse, null, 2)}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default App
