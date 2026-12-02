import './ConnectionStatus.css'

function ConnectionStatus({ isConnected }) {
  return (
    <div className={`connection-status ${isConnected ? 'connected' : 'disconnected'}`}>
      <span className="status-indicator"></span>
      <span className="status-text">
        {isConnected ? '✓ Connected' : '✕ Disconnected'}
      </span>
    </div>
  )
}

export default ConnectionStatus
