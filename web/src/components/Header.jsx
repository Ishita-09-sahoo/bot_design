// components/Header.jsx
import { Wifi, WifiOff, Battery, Activity } from 'lucide-react'

const STATE_COLOR = {
  NAVIGATING:  'text-neon-blue',
  AVOIDING:    'text-amber-400',
  IDENTIFYING: 'text-neon-cyan',
  IDLE:        'text-slate-400',
  DONE:        'text-neon-green',
  ERROR:       'text-neon-red',
}

const STATE_DOT = {
  NAVIGATING:  'online',
  AVOIDING:    'idle',
  IDENTIFYING: 'online',
  IDLE:        'idle',
  DONE:        'online',
  ERROR:       'offline',
}

export default function Header({ status, connected }) {
  const stateColor = STATE_COLOR[status?.state] || 'text-slate-400'
  const dotClass = STATE_DOT[status?.state] || 'idle'
  const bat = status?.battery ?? 0
  const batColor = bat > 50 ? 'text-neon-green' : bat > 20 ? 'text-amber-400' : 'text-neon-red'

  return (
    <header className="border-b border-blue-900/40 bg-navy-900/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="max-w-screen-2xl mx-auto px-6 h-14 flex items-center justify-between">

        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-7 h-7 rounded border border-blue-500/50 flex items-center justify-center"
               style={{ boxShadow: '0 0 8px rgba(59,130,246,0.3)' }}>
            <div className="w-3 h-3 bg-blue-500 rounded-sm" />
          </div>
          <span className="font-display text-sm font-bold tracking-widest text-white uppercase">
            Keus Bot
          </span>
          <span className="text-blue-900/60 text-xs font-mono">|</span>
          <span className="text-slate-500 text-xs font-mono tracking-wider">MISSION CONTROL</span>
        </div>

        {/* Status row */}
        <div className="flex items-center gap-6 text-xs font-mono">

          {/* Robot state */}
          <div className="flex items-center gap-2">
            <span className={`status-dot ${dotClass}`} />
            <span className={`${stateColor} font-semibold tracking-wider`}>
              {status?.state ?? 'UNKNOWN'}
            </span>
          </div>

          {/* Battery */}
          <div className={`flex items-center gap-1.5 ${batColor}`}>
            <Battery size={13} />
            <span>{bat}%</span>
          </div>

          {/* Wi-Fi */}
          <div className={`flex items-center gap-1.5 ${connected ? 'text-neon-green' : 'text-neon-red'}`}>
            {connected ? <Wifi size={13} /> : <WifiOff size={13} />}
            <span>{connected ? `${status?.wifi_strength ?? '--'} dBm` : 'OFFLINE'}</span>
          </div>

          {/* Live indicator */}
          {connected && (
            <div className="flex items-center gap-1.5 text-neon-red">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
              <span className="text-red-400">LIVE</span>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}