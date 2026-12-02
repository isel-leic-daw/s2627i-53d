import './SseEventList.css'

function SseEventList({ events }) {
  const formatData = (data) => {
    if (typeof data === 'string') {
      return data
    }
    return JSON.stringify(data, null, 2)
  }

  return (
    <div className="event-list-container">
      <h2 className="event-list-title">
        📋 Received Events ({events.length})
      </h2>

      {events.length === 0 ? (
        <div className="empty-state">
          <p>No events received yet</p>
          <p className="empty-hint">Connect to the SSE server to start receiving events</p>
        </div>
      ) : (
        <ul className="event-list">
          {events.map((event) => (
            <li key={event.id} className="event-item">
              <div className="event-header">
                <span className={`event-type badge-${event.type}`}>
                  {event.type === 'event-name' ? 'EVENT-NAME' : 'MESSAGE'}
                </span>
                {event.id && <span className="event-id">ID: {event.id}</span>}
                <span className="event-time">🕐 {event.timestamp}</span>
              </div>
              <div className="event-data">
                <code>{formatData(event.data)}</code>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default SseEventList
