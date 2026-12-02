import { useState, useEffect } from 'react'
import './App.css'
import SseEventList from './components/SseEventList'
import ConnectionStatus from './components/ConnectionStatus'

function App() {
  const [events, setEvents] = useState([])
  const [isConnected, setIsConnected] = useState(false)
  const [eventSource, setEventSource] = useState(null)
  const [error, setError] = useState(null)

  console.log("App component rendered...")
  const connectToSSE = () => {
    // Connect to the SSE endpoint at http://localhost:8080/sse
    const apiUrl = 'http://localhost:8080/sse'
    
    try {
      setError(null)
      const source = new EventSource(apiUrl)

      source.onopen = () => {
        console.log('SSE connection established!!!')
        setEvents([])
        setIsConnected(true)
      }

      // Listen for 'event-name' events from the server
      source.addEventListener('slb', (e) => {
        let eventData = e.data
        console.log('slb: Data is not JSON:', eventData)
        try {
          // Try to parse as JSON
          eventData = JSON.parse(e.data)
        } catch (err) {
          // If not JSON, keep as string
          console.log('Data is not JSON:', e.data)
        }

        const newEvent = {
          id: e.lastEventId || Date.now(),
          type: 'slb',
          data: eventData,
          timestamp: new Date().toLocaleTimeString(),
        }
        console.log('New slb event:', newEvent)
        setEvents((prev) => [newEvent, ...prev])
      })

      // Fallback for generic message events
      source.addEventListener('message1', (e) => {
        console.log('message: Data is not JSON:', e.data)
        const newEvent = {
          id: e.lastEventId || Date.now(),
          type: 'message',
          data: e.data,
          timestamp: new Date().toLocaleTimeString(),
        }
        setEvents((prev) => [newEvent, ...prev])
      })

      source.onerror = (error) => {
        console.error('SSE error:', error)
        setIsConnected(false)
        setError('Connection error - server may be unavailable')
        source.close()
      }

      setEventSource(source)
    } catch (err) {
      setError(`Error: ${err.message}`)
      setIsConnected(false)
    }
  }

  const disconnectFromSSE = () => {
    if (eventSource) {
      eventSource.close()
      setEventSource(null)
      setIsConnected(false)
    }
  }

  const clearEvents = () => {
    setEvents([])
  }

  return (
    <div className="app-container">
      <div className="app-card">
        <header className="app-header">
          <h1>🔔 SSE Events Monitor</h1>
          <p className="subtitle">Real-time Server-Sent Events Client</p>
        </header>

        <ConnectionStatus isConnected={isConnected} />

        {error && <div className="error-message">{error}</div>}

        <div className="controls">
          {!isConnected ? (
            <button onClick={connectToSSE} className="btn btn-primary">
              ✓ Connect to SSE
            </button>
          ) : (
            <button onClick={disconnectFromSSE} className="btn btn-secondary">
              ✕ Disconnect
            </button>
          )}
          <button onClick={clearEvents} className="btn btn-tertiary">
            🗑️ Clear Events
          </button>
        </div>

        <SseEventList events={events} />

        <footer className="app-footer">
          <p>📡 Server URL: <code>http://localhost:8080/sse</code></p>
          <p>📊 Total events received: <strong>{events.length}</strong></p>
        </footer>
      </div>
    </div>
  )
}

export default App
