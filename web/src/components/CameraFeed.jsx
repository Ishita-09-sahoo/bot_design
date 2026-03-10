// components/CameraFeed.jsx
import { useState } from 'react'
import { Camera, AlertTriangle } from 'lucide-react'
import { STREAM_URL } from '../lib/api'

export default function CameraFeed({ telemetry }) {
  const [streamError, setStreamError] = useState(false)

  return (
    <div className="panel-glow bracket-tl bracket-br flex flex-col h-full">
      {/* Panel header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-blue-900/30">
        <div className="flex items-center gap-2">
          <Camera size={13} className="text-blue-400" />
          <span className="font-mono text-xs text-blue-300 tracking-widest uppercase">Live Feed</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-mono">
          <span className={`w-1.5 h-1.5 rounded-full ${streamError ? 'bg-red-500' : 'bg-green-400 animate-pulse'}`} />
          <span className={streamError ? 'text-red-400' : 'text-green-400'}>
            {streamError ? 'NO SIGNAL' : '30 FPS'}
          </span>
        </div>
      </div>

      {/* Video area */}
      <div className="relative flex-1 bg-black min-h-0">
        <div className="scan-line" />

        {streamError ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 text-slate-600">
            <AlertTriangle size={32} />
            <span className="font-mono text-xs tracking-wider">CAMERA OFFLINE</span>
            <span className="font-mono text-xs text-slate-700">Check Pi connection</span>
          </div>
        ) : (
          <img
            src={STREAM_URL}
            alt="Live camera feed"
            className="w-full h-full object-contain"
            onError={() => setStreamError(true)}
            onLoad={() => setStreamError(false)}
          />
        )}

        {/* HUD overlays */}
        {!streamError && (
          <>
            {/* Corner brackets */}
            <div className="absolute top-3 left-3 w-6 h-6 border-t border-l border-blue-400/50" />
            <div className="absolute top-3 right-3 w-6 h-6 border-t border-r border-blue-400/50" />
            <div className="absolute bottom-3 left-3 w-6 h-6 border-b border-l border-blue-400/50" />
            <div className="absolute bottom-3 right-3 w-6 h-6 border-b border-r border-blue-400/50" />

            {/* Center crosshair */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="w-8 h-8 relative opacity-30">
                <div className="absolute top-1/2 left-0 right-0 h-px bg-cyan-400" />
                <div className="absolute left-1/2 top-0 bottom-0 w-px bg-cyan-400" />
                <div className="absolute inset-2 border border-cyan-400 rounded-full" />
              </div>
            </div>

            {/* Telemetry overlay */}
            <div className="absolute bottom-3 left-3 right-3 flex justify-between items-end pointer-events-none">
              <div className="flex flex-col gap-1">
                <span className={`font-mono text-xs px-1.5 py-0.5 rounded ${
                  telemetry?.on_path
                    ? 'bg-green-950/80 text-green-400'
                    : 'bg-red-950/80 text-red-400'
                }`}>
                  {telemetry?.on_path ? '● ON PATH' : '⚠ OFF PATH'}
                </span>
                {telemetry?.obstacle_detected && (
                  <span className="font-mono text-xs px-1.5 py-0.5 rounded bg-amber-950/80 text-amber-400 animate-pulse">
                    ⚠ OBSTACLE
                  </span>
                )}
              </div>
              <div className="text-right">
                <div className="font-mono text-xs text-slate-400">
                  HDG: <span className="text-blue-300">{telemetry?.heading ?? '--'}</span>
                </div>
                <div className="font-mono text-xs text-slate-400">
                  SPD: <span className="text-blue-300">{((telemetry?.speed ?? 0) * 100).toFixed(0)}%</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}