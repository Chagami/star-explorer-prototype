# 🪐 Chabot Space Explorer: Quantum Orbit

An interactive, multi-user space exploration prototype designed for the Chabot Space & Science Center. This project transforms a "Big Screen" (Orbit View) into a shared interactive playground controlled by mobile device gyroscopes.

## 🛠 Features
* **Real-time Synchronization:** Multiple users can scan the galaxy simultaneously using Socket.io.
* **Dynamic HUD:** Hover over celestial bodies to reveal scientific data, sector locations, and mission status.
* **Exoplanet Discovery:** Users can "spawn" new planets into the shared universe from their phones.
* **Planet Landing:** Smooth "teleportation" transitions to procedurally generated, rugged 3D surfaces based on the target planet's type (Rock, Ice, or Gas).
* **Atmospheric FX:** Custom nebula backgrounds, star-drift, and planetary cloud layers.

---

## 🚦 Quick Start

### 1. Prerequisites
* [Node.js](https://nodejs.org/) installed on the host PC.
* A mobile device on the same local Wi-Fi network as the PC.

### 2. Installation
1.  Clone the repository:
    ```bash
    git clone [https://github.com/Chagami/star-explorer-prototype.git](https://github.com/Chagami/star-explorer-prototype.git)
    cd star-explorer-prototype
    ```
2.  Install dependencies:
    ```bash
    npm install express socket.io
    ```

### 3. Launching Mission Control
1.  **Start the server:**
    ```bash
    node server.js
    ```
2.  **Open the Big Screen:** On the host PC, open `http://localhost:3000` in a Chrome or Edge browser.
3.  **Connect Mobile Controllers:**
    Find your PC's local IP address (e.g., `192.168.1.50`). On your mobile device, navigate to:
    `http://192.168.1.50:3000/controller.html`

---

## 🎮 Controls
* **Initialize Link:** Press this on the phone to request motion sensor permissions.
* **Tilt/Rotate Phone:** Move your scanner reticle across the starfield.
* **Send Scanner Probe:** Spawns a new exoplanet at your current cursor position.
* **Teleport:** If hovering over a planet, transports you to its surface.
* **Extract:** Returns you from the surface to orbital view.

---

## 📂 Project Structure
* `server.js`: Node/Express backend with Socket.io coordination.
* `public/index.html`: The main 3D visualization (Three.js).
* `public/controller.html`: The mobile interface for users.
* `package.json`: Project metadata and dependencies.

---

## ⚠️ Troubleshooting

### Motion Sensors Not Working?
* **HTTPS Requirement:** Most modern browsers (especially Safari on iOS) require a secure connection to access the gyroscope. For local testing, ensure you allow "Insecure Content" or use a service like **ngrok** to provide an `https://` tunnel.
* **Permissions:** On iOS, you must click the "Initialize Link" button to trigger the native permission popup.

### Connection Issues
* Ensure the PC's firewall allows traffic on port `3000`.
* Double-check that both devices are on the exact same Wi-Fi SSID (Guest networks often block device-to-device communication).

---

## 🧪 Development
To modify the terrain generation or star density, look for the `enterSurface` and `starGeo` sections in `public/index.html`.
