# Real-time Location Tracker (Socket.IO & Leaflet)

A real-time device tracking application built with Node.js, Express, Socket.IO, and Leaflet.js. This application allows multiple users to view each other's live locations on an interactive map.

## 🚀 Intent
The project demonstrates the power of real-time bidirectional communication using WebSockets. It's designed to track multiple clients simultaneously, providing an instant visual representation of movement across different devices (Mobile/Desktop).

## 🏗️ Architecture & System Design

### 1. Technology Stack
- **Frontend**: EJS (Templating), Leaflet.js (Map Engine), Socket.IO Client.
- **Backend**: Node.js, Express.js, Socket.IO Server.
- **Real-time Engine**: WebSockets via Socket.IO.
- **Security**: Local HTTPS (Self-signed) to enable Geolocation API on mobile devices.

### 2. High-Level Flow
1. **Connection**: A client connects to the server and is assigned a unique `socket.id`.
2. **Location Tracking**: The client uses the browser's Geolocation API (`watchPosition`) to track coordinates.
3. **Data Transmission**: The client emits `send-location` events with latitude and longitude.
4. **Broadcasting**: The server receives the data and broadcasts a `location-update` event to **all other connected clients**, including the sender's unique ID.
5. **Rendering**: Every client listens for `location-update`. If the ID is new, it creates a marker; if it exists, it updates the marker's position using Leaflet.
6. **Disconnection**: When a user leaves, the server detects the `disconnect` event and notifies all clients to remove that specific marker.

### 3. Key Design Choices
- **Event-Driven**: The system is entirely reactive. No polling is used, ensuring low latency and minimal battery drain compared to traditional AJAX requests.
- **State Management**: The map markers are managed in a local object (`markers`) on the frontend, keyed by `socket.id` for $O(1)$ lookup and updates.
- **Secure Origin**: Implemented `https` module in Node.js to satisfy modern browser requirements for Geolocation on mobile devices over a local network.

## 🛠️ Setup Instructions

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Generate Certificates (for Mobile Testing)**:
   ```bash
   openssl req -x509 -newkey rsa:2048 -keyout key.pem -out cert.pem -days 365 -nodes
   ```

3. **Run the Server**:
   ```bash
   node app.js
   ```

4. **Access**:
   - Desktop: `https://localhost:3000`
   - Mobile: `https://<YOUR_LOCAL_IP>:3000` (Accept the security warning to proceed).

## 📂 Project Structure
- `app.js`: Server-side logic and socket handling.
- `public/js/script.js`: Client-side map rendering and location emitting.
- `views/index.ejs`: Main UI layout.
- `public/css/style.css`: Basic styling for map container.
