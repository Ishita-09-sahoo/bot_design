// components/TimerDisplay.jsx
import { Clock } from 'lucide-react'
import { useTimer } from '../hooks/useRobotData'

export default function TimerDisplay({ timer }) {
  const { display, elapsed, pct, urgent } = useTimer(timer?.elapsed_ms ?? 0, timer?.running)

  return (
    <div className="panel-glow p-4 flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Clock size={13} className="text-blue-400" />
          <span className="font-mono text-xs text-blue-300 tracking-widest uppercase">Timer</span>
        </div>
        <span className={`font-mono text-xs px-2 py-0.5 rounded ${
          timer?.running
            ? 'bg-green-950/50 text-green-400 border border-green-800/40'
            : 'bg-slate-900/50 text-slate-500 border border-slate-800/40'
        }`}>
          {timer?.running ? 'RUNNING' : 'STOPPED'}
        </span>
      </div>

      {/* Big countdown */}
      <div className="text-center py-2">
        <div className={`font-display text-5xl font-bold tabular-nums tracking-widest transition-colors ${
          urgent ? 'text-neon-red animate-pulse' : 'text-white'
        }`}
          style={urgent ? {} : { textShadow: '0 0 20px rgba(96,165,250,0.4)' }}>
          {display}
        </div>
        <div className="text-slate-600 font-mono text-xs mt-1 tracking-widest">REMAINING</div>
      </div>

      {/* Progress bar */}
      <div className="space-y-1">
        <div className="h-1.5 bg-navy-800 rounded-full overflow-hidden border border-blue-900/30">
          <div
            className={`h-full rounded-full transition-all duration-500 ${
              urgent
                ? 'bg-linear-to-r from-red-600 to-red-400'
                : 'bg-linear-to-r from-blue-600 to-cyan-400'
            }`}
            style={{ width: `${pct}%` }}
          />
        </div>
        <div className="flex justify-between font-mono text-xs text-slate-600">
          <span>ELAPSED {elapsed}</span>
          <span>{pct.toFixed(0)}%</span>
        </div>
      </div>
    </div>
  )
}