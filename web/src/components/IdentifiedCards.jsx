// components/IdentifiedCards.jsx
import { Eye, CheckCircle2, Circle } from 'lucide-react'

const TOTAL_CARDS = 16

// Generate full 16-slot grid from identified list
function buildGrid(cards) {
  const identified = new Map(cards.map(c => [c.id, c]))
  return Array.from({ length: TOTAL_CARDS }, (_, i) => ({
    slot: i + 1,
    ...(identified.get(i + 1) || null),
    identified: identified.has(i + 1),
  }))
}

function ConfidenceBar({ value }) {
  const pct = Math.round(value * 100)
  const color = pct >= 90 ? 'bg-green-400' : pct >= 75 ? 'bg-amber-400' : 'bg-red-400'
  return (
    <div className="flex items-center gap-1.5 mt-0.5">
      <div className="flex-1 h-0.5 bg-navy-700 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full`} style={{ width: `${pct}%` }} />
      </div>
      <span className="text-xs font-mono text-slate-500 w-7 text-right">{pct}%</span>
    </div>
  )
}

function timeAgo(ts) {
  const s = Math.floor((Date.now() - ts) / 1000)
  if (s < 60) return `${s}s ago`
  return `${Math.floor(s / 60)}m ago`
}

export default function IdentifiedCards({ identified }) {
  const cards = identified?.cards ?? []
  const grid = buildGrid(cards)
  const count = cards.length

  return (
    <div className="panel-glow flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-blue-900/30">
        <div className="flex items-center gap-2">
          <Eye size={13} className="text-blue-400" />
          <span className="font-mono text-xs text-blue-300 tracking-widest uppercase">
            Identified Cards
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="font-display text-sm font-bold text-neon-green">{count}</span>
          <span className="text-slate-600 font-mono text-xs">/ {TOTAL_CARDS}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="px-4 py-2 border-b border-blue-900/20">
        <div className="h-1 bg-navy-800 rounded-full overflow-hidden">
          <div
            className="h-full bg-linear-to-r from-blue-600 to-green-400 rounded-full transition-all duration-700"
            style={{ width: `${(count / TOTAL_CARDS) * 100}%` }}
          />
        </div>
      </div>

      {/* Last identified banner */}
      {cards.length > 0 && (
        <div className="mx-4 mt-3 flex items-center gap-3 bg-green-950/30 border border-green-800/30 rounded px-3 py-2">
          <CheckCircle2 size={13} className="text-green-400 shrink-0" />
          <div className="flex-1 min-w-0">
            <div className="text-xs font-mono text-slate-400">LAST IDENTIFIED</div>
            <div className="text-sm font-semibold text-neon-green truncate">
              {cards[cards.length - 1]?.label}
            </div>
          </div>
          <ConfidenceBar value={cards[cards.length - 1]?.confidence ?? 0} />
        </div>
      )}

      {/* Card grid */}
      <div className="flex-1 overflow-y-auto px-4 py-3 min-h-0">
        <div className="grid grid-cols-2 gap-2">
          {grid.map((card) => (
            <div
              key={card.slot}
              className={`card-badge animate-fade-in ${card.identified ? 'identified' : 'pending'}`}
            >
              <span className={`font-mono text-xs w-5 shrink-0 ${card.identified ? 'text-green-500' : 'text-slate-700'}`}>
                {String(card.slot).padStart(2, '0')}
              </span>
              {card.identified ? (
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-semibold text-green-300 truncate">{card.label}</div>
                  <div className="flex items-center justify-between">
                    <ConfidenceBar value={card.confidence} />
                    <span className="text-slate-600 font-mono text-xs ml-2 shrink-0">
                      {timeAgo(card.timestamp)}
                    </span>
                  </div>
                </div>
              ) : (
                <span className="text-slate-700 text-xs font-mono">—</span>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}