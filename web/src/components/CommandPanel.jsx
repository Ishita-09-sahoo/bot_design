// components/CommandPanel.jsx
import { useState } from 'react'
import { Terminal, Play, Square, RotateCcw } from 'lucide-react'
import { API } from '../lib/api'

function CmdButton({ label, icon: Icon, color, onClick, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`flex items-center justify-center gap-2 px-3 py-2 rounded border font-mono text-xs tracking-wider
        transition-all duration-150 active:scale-95 disabled:opacity-30 disabled:cursor-not-allowed
        ${color}`}
    >
      <Icon size={12} />
      {label}
    </button>
  )
}

export default function CommandPanel({ connected }) {
  const [log, setLog] = useState([
    { t: Date.now(), msg: 'Dashboard initialized', type: 'info' },
  ])

  const addLog = (msg, type = 'info') =>
    setLog(prev => [...prev.slice(-19), { t: Date.now(), msg, type }])

  const send = async (cmd) => {
    addLog(`→ CMD: ${cmd.toUpperCase()}`, 'cmd')
    try {
      const res = await API.command(cmd)
      addLog(`✓ ${res?.message ?? 'OK'}`, 'ok')
    } catch {
      addLog(`✗ No response from Pi`, 'err')
    }
  }

  return (
    <div className="panel-glow flex flex-col gap-3 p-4">
      <div className="flex items-center gap-2">
        <Terminal size={13} className="text-blue-400" />
        <span className="font-mono text-xs text-blue-300 tracking-widest uppercase">Commands</span>
      </div>

      {/* Buttons */}
      <div className="grid grid-cols-3 gap-2">
        <CmdButton
          label="START"
          icon={Play}
          color="border-green-700/50 text-green-400 hover:bg-green-950/40 hover:border-green-500/60"
          onClick={() => send('start')}
          disabled={!connected}
        />
        <CmdButton
          label="STOP"
          icon={Square}
          color="border-red-700/50 text-red-400 hover:bg-red-950/40 hover:border-red-500/60"
          onClick={() => send('stop')}
          disabled={!connected}
        />
        <CmdButton
          label="RESET"
          icon={RotateCcw}
          color="border-slate-700/50 text-slate-400 hover:bg-slate-800/40 hover:border-slate-500/60"
          onClick={() => send('reset')}
          disabled={!connected}
        />
      </div>

      {/* Log */}
      <div className="bg-black/40 rounded border border-blue-900/20 p-2 h-24 overflow-y-auto font-mono text-xs space-y-0.5">
        {log.map((l, i) => (
          <div key={i} className={`flex gap-2 ${
            l.type === 'err' ? 'text-red-400'
            : l.type === 'ok'  ? 'text-green-400'
            : l.type === 'cmd' ? 'text-cyan-400'
            : 'text-slate-500'
          }`}>
            <span className="text-slate-700 shrink-0">
              {new Date(l.t).toLocaleTimeString('en', { hour12: false })}
            </span>
            <span>{l.msg}</span>
          </div>
        ))}
      </div>
    </div>
  )
}