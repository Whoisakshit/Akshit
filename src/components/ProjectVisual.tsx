import { ProjectItem } from '../data/profile'

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'agentbastion') {
    return (
      <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#080b10]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(circle at 50% 45%, rgba(16,185,129,0.34), transparent 60%), radial-gradient(circle at 18% 75%, rgba(155,92,255,0.22), transparent 55%)',
          }}
        />
        <svg viewBox="0 0 280 110" className="relative h-full w-full p-2">
          <line x1="56" y1="55" x2="112" y2="55" stroke="#9B5CFF" strokeWidth="1.5" strokeDasharray="3 3" />
          <line x1="168" y1="55" x2="224" y2="55" stroke="#10B981" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="20" y="38" width="48" height="34" rx="7" fill="#111520" stroke="#9B5CFF" strokeWidth="1.4" />
          <text x="44" y="58" textAnchor="middle" fill="#E2E8F0" fontSize="8" fontFamily="JetBrains Mono, monospace">LLM</text>
          <path d="M140 20 L168 34 V60 C168 78 154 88 140 94 C126 88 112 78 112 60 V34 Z" fill="#0F1B1C" stroke="#10B981" strokeWidth="1.8" />
          <text x="140" y="55" textAnchor="middle" fill="#34D399" fontSize="7" fontFamily="JetBrains Mono, monospace">MCP</text>
          <text x="140" y="66" textAnchor="middle" fill="#CBD5E1" fontSize="6" fontFamily="JetBrains Mono, monospace">PROXY</text>
          <rect x="212" y="38" width="48" height="34" rx="7" fill="#111520" stroke="#00D9FF" strokeWidth="1.4" />
          <text x="236" y="58" textAnchor="middle" fill="#E2E8F0" fontSize="7.5" fontFamily="JetBrains Mono, monospace">TOOLS</text>
        </svg>
        <div className="absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 font-mono-code text-[9px] text-[#34D399]">
          firewall · taint · sha256 log
        </div>
      </div>
    )
  }

  if (type === 'auralis') {
    const bars = [18, 34, 24, 52, 68, 42, 76, 58, 38, 62, 48, 30, 64, 50, 26, 40, 22, 16]
    return (
      <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background: 'radial-gradient(circle at 30% 40%, rgba(155,92,255,0.4), transparent 60%), radial-gradient(circle at 75% 60%, rgba(0,217,255,0.28), transparent 55%)',
          }}
        />
        <div className="relative flex items-center gap-1.5">
          {bars.map((height, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full transition-all duration-500 group-hover:scale-y-115"
              style={{
                height: `${height}%`,
                minHeight: `${height * 0.58}px`,
                background:
                  idx > 8
                    ? 'linear-gradient(180deg, #00D9FF, #9B5CFF)'
                    : 'linear-gradient(180deg, #9B5CFF, #4C1D95)',
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 font-mono-code text-[9px] text-[#00D9FF]">
          xls-r + aasist · sip :5060
        </div>
      </div>
    )
  }

  if (type === 'pentagi') {
    return (
      <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
        <div
          className="absolute inset-0 opacity-35"
          style={{ background: 'radial-gradient(circle at 60% 45%, rgba(0,217,255,0.34), transparent 62%)' }}
        />
        <svg viewBox="0 0 280 110" className="relative h-full w-full p-2">
          <g stroke="rgba(0,217,255,0.35)" strokeWidth="1.2" strokeDasharray="3 3">
            <line x1="48" y1="55" x2="112" y2="28" />
            <line x1="48" y1="55" x2="112" y2="82" />
            <line x1="112" y1="28" x2="180" y2="55" />
            <line x1="112" y1="82" x2="180" y2="55" />
            <line x1="180" y1="55" x2="236" y2="55" />
          </g>
          {[
            { x: 48, y: 55, label: 'SCOPE', color: '#9B5CFF' },
            { x: 112, y: 28, label: 'RECON', color: '#00D9FF' },
            { x: 112, y: 82, label: 'KALI', color: '#00D9FF' },
            { x: 180, y: 55, label: 'GEMINI', color: '#9B5CFF' },
            { x: 236, y: 55, label: 'REPORT', color: '#10B981' },
          ].map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="14" fill="#11141C" stroke={node.color} strokeWidth="1.5" />
              <text x={node.x} y={node.y + 3} textAnchor="middle" fill="#E5E7EB" fontSize="6.5" fontFamily="JetBrains Mono, monospace">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 font-mono-code text-[9px] text-[#00D9FF]">
          go · docker · gemini
        </div>
      </div>
    )
  }

  if (type === 'ctf') {
    return (
      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#080a0f] p-3 font-mono-code text-[10px]">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(circle at 80% 25%, rgba(16,185,129,0.35), transparent 60%)' }}
        />
        <div className="relative flex items-center justify-between text-[9px] text-slate-400">
          <span>sandbox://multi-agent</span>
          <span className="text-[#10B981]">ISOLATED</span>
        </div>
        <div className="relative space-y-1.5">
          {[
            { name: 'claude', color: '#9B5CFF', w: '82%' },
            { name: 'codex', color: '#00D9FF', w: '68%' },
            { name: 'gemini', color: '#10B981', w: '90%' },
          ].map((agent) => (
            <div key={agent.name} className="flex items-center gap-2 text-[9px]">
              <span className="w-12 text-slate-300">{agent.name}</span>
              <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
                <div className="h-full rounded-full" style={{ width: agent.w, backgroundColor: agent.color }} />
              </div>
            </div>
          ))}
        </div>
        <div className="relative text-[9px] text-slate-500">docker · 3 agents</div>
      </div>
    )
  }

  if (type === 'campus') {
    const modules = ['Students', 'Faculty', 'Timetable', 'Attend', 'Exams', 'Events', 'Issues', 'Stock', 'Analytics']
    return (
      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12] p-3">
        <div
          className="absolute inset-0 opacity-30"
          style={{ background: 'radial-gradient(circle at 20% 80%, rgba(155,92,255,0.4), transparent 60%)' }}
        />
        <div className="relative grid grid-cols-3 gap-1.5">
          {modules.map((mod, i) => (
            <div
              key={mod}
              className="rounded border px-1.5 py-1 text-center font-mono-code text-[8.5px]"
              style={{
                borderColor: i === 8 ? 'rgba(0,217,255,0.45)' : 'rgba(255,255,255,0.09)',
                backgroundColor: i === 8 ? 'rgba(0,217,255,0.12)' : 'rgba(255,255,255,0.04)',
                color: i === 8 ? '#00D9FF' : '#CBD5E1',
              }}
            >
              {mod}
            </div>
          ))}
        </div>
        <div className="relative font-mono-code text-[9px] text-slate-400">react · flask · mysql</div>
      </div>
    )
  }

  if (type === 'displaceos') {
    return (
      <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090c14]">
        <div
          className="absolute inset-0 opacity-35"
          style={{ background: 'radial-gradient(circle at 65% 45%, rgba(0,217,255,0.34), transparent 60%)' }}
        />
        <svg viewBox="0 0 280 110" className="relative h-full w-full p-2">
          <circle cx="140" cy="55" r="34" fill="none" stroke="rgba(0,217,255,0.2)" strokeWidth="1" />
          <circle cx="140" cy="55" r="18" fill="none" stroke="rgba(155,92,255,0.35)" strokeWidth="1.2" />
          <line x1="70" y1="30" x2="140" y2="55" stroke="#00D9FF" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="215" y1="34" x2="140" y2="55" stroke="#9B5CFF" strokeWidth="1.2" strokeDasharray="3 3" />
          <line x1="90" y1="84" x2="140" y2="55" stroke="#10B981" strokeWidth="1.2" strokeDasharray="3 3" />
          <circle cx="140" cy="55" r="6" fill="#00D9FF" />
          <circle cx="70" cy="30" r="4" fill="#00D9FF" />
          <circle cx="215" cy="34" r="4" fill="#9B5CFF" />
          <circle cx="90" cy="84" r="4" fill="#10B981" />
        </svg>
        <div className="absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 font-mono-code text-[9px] text-[#00D9FF]">
          disaster relief · typescript
        </div>
      </div>
    )
  }

  if (type === 'proc') {
    const rows = [
      { pid: '1042', cmd: 'systemd', mem: '1.2%' },
      { pid: '2418', cmd: 'dockerd', mem: '4.8%' },
      { pid: '4081', cmd: 'proc_mon', mem: '0.4%' },
    ]
    return (
      <div className="relative flex h-32 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#080a0f] p-3 font-mono-code text-[9.5px]">
        <div className="text-[#00D9FF]">/proc/[pid]/stat</div>
        <div className="space-y-1">
          {rows.map((r) => (
            <div key={r.pid} className="grid grid-cols-3 text-slate-200">
              <span className="text-[#9B5CFF]">{r.pid}</span>
              <span>{r.cmd}</span>
              <span className="text-right text-[#10B981]">{r.mem}</span>
            </div>
          ))}
        </div>
        <div className="text-[8.5px] text-slate-500">c++ · linux</div>
      </div>
    )
  }

  return (
    <div className="relative flex h-32 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
      <svg viewBox="0 0 280 110" className="relative h-full w-full p-2">
        <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.2">
          <line x1="36" y1="84" x2="95" y2="28" />
          <line x1="95" y1="28" x2="170" y2="38" />
          <line x1="95" y1="28" x2="132" y2="82" />
          <line x1="132" y1="82" x2="205" y2="79" />
          <line x1="170" y1="38" x2="244" y2="26" />
        </g>
        <polyline points="36,84 132,82 170,38 244,26" fill="none" stroke="#00D9FF" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="36" cy="84" r="5.5" fill="#10B981" />
        <circle cx="132" cy="82" r="4.5" fill="#9B5CFF" />
        <circle cx="170" cy="38" r="4.5" fill="#9B5CFF" />
        <circle cx="244" cy="26" r="5.5" fill="#00D9FF" />
      </svg>
      <div className="absolute bottom-2 left-2.5 rounded bg-black/55 px-2 py-0.5 font-mono-code text-[9px] text-[#10B981]">
        dijkstra · bellman-ford · a*
      </div>
    </div>
  )
}
