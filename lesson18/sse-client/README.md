# SSE Client

A simple React application that displays Server-Sent Events (SSE) received from the Spring Boot backend server in a real-time list.

## Features

- 🔗 Real-time SSE connection management
- 📋 List of received events with timestamps and IDs
- 🎨 Beautiful, responsive UI with live event updates
- 📊 Event counter
- 🌐 Connection status indicator with pulse animation
- 📱 Mobile-friendly design
- 📋 JSON data formatting for better readability

## Prerequisites

- Node.js (v14 or higher)
- npm or pnpm
- Backend SSE server running at `http://localhost:8080`

## Installation

```bash
npm install
# or
pnpm install
```

## Development

```bash
npm run dev
# or
pnpm dev
```

The application will start on `http://localhost:5173`

**Note:** The client connects directly to `http://localhost:8080/sse` on the backend server.

## Usage

1. Make sure the SSE backend is running on `http://localhost:8080`
2. Click the **"Connect to SSE"** button to establish a connection
3. The backend server will send 10 events (one per second)
4. Each event shows:
   - Event type badge ("EVENT-NAME")
   - Event ID (from the server)
   - Timestamp when the event was received
   - Event data (formatted as JSON):
     - `currentTime`: ISO 8601 timestamp
     - `epoch`: Unix epoch seconds
5. Click **"Clear Events"** to remove all displayed events
6. Click **"Disconnect"** to close the SSE connection

## Backend Integration

The client connects to the SSE endpoint at:
```
GET http://localhost:8080/sse
```

### Expected Server Response

The server responds with:
- Status: 200 OK
- Content-Type: text/event-stream
- Events format:
  ```
  event: event-name
  id: 0
  data: {"currentTime":"2026-11-06T03:55:43.333Z","epoch":1730876143}

  event: event-name
  id: 1
  data: {"currentTime":"2026-11-06T03:55:44.334Z","epoch":1730876144}
  ```

## Build

```bash
npm run build
# or
pnpm build
```

## Project Structure

```
sse-client/
├── src/
│   ├── components/
│   │   ├── ConnectionStatus.jsx      # Connection status indicator with pulse
│   │   ├── ConnectionStatus.css
│   │   ├── SseEventList.jsx          # Event list display with JSON formatting
│   │   └── SseEventList.css
│   ├── App.jsx                       # Main application component
│   ├── App.css
│   └── main.jsx                      # React entry point
├── index.html                        # HTML template
├── vite.config.js                    # Vite configuration
├── package.json
├── .gitignore
└── README.md
```

## Technologies

- React 18
- Vite
- CSS3 (flexbox, animations, gradients)
- EventSource API for SSE

## Key Components

### App.jsx
Main component handling:
- SSE connection lifecycle
- Event receiving and parsing
- State management (events, connection status, errors)
- User interactions (connect, disconnect, clear)

### SseEventList.jsx
Displays received events with:
- Event type badge
- Event ID (from server's `lastEventId`)
- Timestamp
- Formatted JSON data

### ConnectionStatus.jsx
Shows connection status with:
- Color-coded indicator (green/red)
- Pulse animation when connected
- Real-time status text

## Troubleshooting

### Connection Failed
- Ensure backend server is running on `http://localhost:8080`
- Check browser console for CORS errors
- Verify the backend has CORS enabled if running on different domains

### No Events Appearing
- Check browser console for JavaScript errors
- Verify the server is sending events with `event: event-name` header
- Check network tab to see incoming SSE stream

### Reconnection
- The browser automatically handles reconnection based on server's `retry` header
- Manual reconnection is available via "Disconnect" and "Connect" buttons

