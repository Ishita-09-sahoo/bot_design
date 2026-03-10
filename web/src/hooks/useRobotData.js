// hooks/useRobotData.js
import { useState, useEffect, useCallback, useRef } from 'react'
import { API, MOCK } from '../lib/api'

const DEV_MODE = import.meta.env.DEV  // uses mock data if Pi unreachable

async function safeFetch(apiFn, mockData) {
  try {
    return await apiFn()
  } catch {
    return mockData
  }
}

export function useRobotData(pollInterval = 500) {
  const [status,    setStatus]    = useState(MOCK.status)
  const [identified, setIdentified] = useState(MOCK.identified)
  const [timer,     setTimer]     = useState(MOCK.timer)
  const [telemetry, setTelemetry] = useState(MOCK.telemetry)
  const [connected, setConnected] = useState(false)

  const poll = useCallback(async () => {
    try {
      const [s, i, t, tel] = await Promise.all([
        safeFetch(API.status,     MOCK.status),
        safeFetch(API.identified, MOCK.identified),
        safeFetch(API.timer,      MOCK.timer),
        safeFetch(API.telemetry,  MOCK.telemetry),
      ])
      setStatus(s)
      setIdentified(i)
      setTimer(t)
      setTelemetry(tel)
      setConnected(true)
    } catch {
      setConnected(false)
    }
  }, [])

  useEffect(() => {
    poll()
    const id = setInterval(poll, pollInterval)
    return () => clearInterval(id)
  }, [poll, pollInterval])

  return { status, identified, timer, telemetry, connected }
}

// Hook for formatted timer display
export function useTimer(elapsed_ms, running) {
  const total = Math.floor(elapsed_ms / 1000)
  const remaining = Math.max(0, 300 - total)  // 5 min max
  const mins = String(Math.floor(remaining / 60)).padStart(2, '0')
  const secs = String(remaining % 60).padStart(2, '0')
  const elapsed_mins = String(Math.floor(total / 60)).padStart(2, '0')
  const elapsed_secs = String(total % 60).padStart(2, '0')
  const pct = Math.min(100, (total / 300) * 100)
  const urgent = remaining < 60

  return { display: `${mins}:${secs}`, elapsed: `${elapsed_mins}:${elapsed_secs}`, pct, urgent, remaining }
}