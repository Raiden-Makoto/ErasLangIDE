import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)
  const [apiResponse, setApiResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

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
          <h2 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>API Test</h2>
          <button onClick={testFetch} disabled={loading}>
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
      </div>
    </div>
  )
}

export default App
