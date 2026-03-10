// lib/api.js
// All communication with the Raspberry Pi server
// Pi runs Flask on port 5000; Vite proxies /api → http://raspberrypi.local:5000

const BASE = '/api'

export const API = {
  // GET /status  → { state, battery, wifi_strength }
  status: () => fetch(`${BASE}/status`).then(r => r.json()),

  // GET /identified → { cards: [{id, label, confidence, timestamp}], count: number }
  identified: () => fetch(`${BASE}/identified`).then(r => r.json()),

  // GET /timer → { elapsed_ms, running }
  timer: () => fetch(`${BASE}/timer`).then(r => r.json()),

  // GET /telemetry → { speed, heading, on_path, obstacle_detected }
  telemetry: () => fetch(`${BASE}/telemetry`).then(r => r.json()),

  // POST /command  body: { cmd: 'start' | 'stop' | 'reset' }
  command: (cmd) =>
    fetch(`${BASE}/command`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ cmd }),
    }).then(r => r.json()),
}

// Live MJPEG stream URL (used directly in <img> src)
export const STREAM_URL = '/stream'

// Mock data for development (when Pi is not connected)
export const MOCK = {
  status: { state: 'NAVIGATING', battery: 78, wifi_strength: -52 },
  identified: {
    cards: [
      { id: 1, label: 'Apple',      confidence: 0.98, timestamp: Date.now() - 40000 },
      { id: 2, label: 'Car',        confidence: 0.94, timestamp: Date.now() - 35000 },
      { id: 3, label: 'Dog',        confidence: 0.91, timestamp: Date.now() - 28000 },
      { id: 4, label: 'House',      confidence: 0.96, timestamp: Date.now() - 20000 },
      { id: 5, label: 'Tree',       confidence: 0.89, timestamp: Date.now() - 14000 },
    ],
    count: 5,
  },
  timer: { elapsed_ms: 127000, running: true },
  telemetry: { speed: 0.35, heading: 'FORWARD', on_path: true, obstacle_detected: false },
}