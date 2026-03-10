import { Routes, Route } from 'react-router-dom'
import Header    from './components/Header'
import Dashboard from './pages/Dashboard'
import { useRobotData } from './hooks/useRobotData'

export default function App() {
  const { status, identified, timer, telemetry, connected } = useRobotData(500)

  return (
    <div className="scanlines min-h-screen bg-navy-950 animate-flicker">
      <Header status={status} connected={connected} />
      <Routes>
        <Route
          path="/"
          element={
            <Dashboard
              status={status}
              identified={identified}
              timer={timer}
              telemetry={telemetry}
              connected={connected}
            />
          }
        />
      </Routes>
    </div>
  )
}