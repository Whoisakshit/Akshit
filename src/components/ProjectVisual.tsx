import { ProjectItem } from '../data/profile'

export function ProjectVisual({ type }: { type: ProjectItem['visualType'] }) {
  if (type === 'auralis') {
    const bars = [18, 34, 24, 52, 68, 42, 76, 58, 38, 62, 48, 30, 64, 50, 26, 40, 22, 16]
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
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
                minHeight: `${height * 0.65}px`,
                background:
                  idx > 8
                    ? 'linear-gradient(180deg, #00D9FF, #9B5CFF)'
                    : 'linear-gradient(180deg, #9B5CFF, #4C1D95)',
                opacity: 0.75 + (idx % 3) * 0.08,
              }}
            />
          ))}
        </div>
        <div className="absolute bottom-2 left-2.5 flex items-center gap-1.5 rounded bg-black/50 px-2 py-0.5 font-mono-code text-[9px] text-[#00D9FF] backdrop-blur-sm">
          <span className="h-1.5 w-1.5 rounded-full bg-[#10B981]" />
          wav2vec2 · spectrogram
        </div>
        <div className="absolute right-2.5 top-2 rounded bg-[#9B5CFF]/20 px-1.5 py-0.5 font-mono-code text-[9px] text-[#D8B4FE]">
          REAL / CLONE
        </div>
      </div>
    )
  }

  if (type === 'pentagi') {
    return (
      <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
        <div
          className="absolute inset-0 opacity-35"
          style={{
            background: 'radial-gradient(circle at 60% 45%, rgba(0,217,255,0.34), transparent 62%)',
          }}
        />
        <svg viewBox="0 0 280 120" className="relative h-full w-full p-2">
          <g stroke="rgba(0,217,255,0.35)" strokeWidth="1.2" strokeDasharray="3 3">
            <line x1="48" y1="60" x2="112" y2="30" />
            <line x1="48" y1="60" x2="112" y2="90" />
            <line x1="112" y1="30" x2="180" y2="60" />
            <line x1="112" y1="90" x2="180" y2="60" />
            <line x1="180" y1="60" x2="236" y2="60" />
          </g>
          {[
            { x: 48, y: 60, label: 'SCOPE', color: '#9B5CFF' },
            { x: 112, y: 30, label: 'RECON', color: '#00D9FF' },
            { x: 112, y: 90, label: 'KALI', color: '#00D9FF' },
            { x: 180, y: 60, label: 'GEMINI', color: '#9B5CFF' },
            { x: 236, y: 60, label: 'REPORT', color: '#10B981' },
          ].map((node) => (
            <g key={node.label}>
              <circle cx={node.x} cy={node.y} r="14" fill="#11141C" stroke={node.color} strokeWidth="1.5" />
              <text
                x={node.x}
                y={node.y + 3}
                textAnchor="middle"
                fill="#E5E7EB"
                fontSize="6.5"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.label}
              </text>
            </g>
          ))}
        </svg>
        <div className="absolute bottom-2 left-2.5 rounded bg-black/50 px-2 py-0.5 font-mono-code text-[9px] text-[#00D9FF]">
          go · docker · kali
        </div>
      </div>
    )
  }

  if (type === 'ctf') {
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#080a0f] p-3 font-mono-code text-[10px]">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 80% 25%, rgba(16,185,129,0.35), transparent 60%)',
          }}
        />
        <div className="relative flex items-center justify-between text-[9px] text-slate-400">
          <span>sandbox://multi-agent</span>
          <span className="text-[#10B981]">ISOLATED</span>
        </div>
        <div className="relative space-y-1.5">
          {[
            { name: 'agent_claude', role: 'crypto / rev', color: '#9B5CFF', w: '82%' },
            { name: 'agent_codex', role: 'exploit / py', color: '#00D9FF', w: '68%' },
            { name: 'agent_gemini', role: 'web / recon', color: '#10B981', w: '90%' },
          ].map((agent) => (
            <div key={agent.name} className="space-y-0.5">
              <div className="flex items-center justify-between text-[9px]">
                <span className="text-slate-200">{agent.name}</span>
                <span className="text-slate-400">{agent.role}</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full transition-all duration-500 group-hover:brightness-125"
                  style={{ width: agent.w, backgroundColor: agent.color }}
                />
              </div>
            </div>
          ))}
        </div>
        <div className="relative text-[9px] text-slate-400">
          docker run --rm --network=sandbox ctf-solver
        </div>
      </div>
    )
  }

  if (type === 'campus') {
    const modules = ['Students', 'Faculty', 'Timetable', 'Attendance', 'Exams', 'Events', 'Issues', 'Inventory', 'Analytics']
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12] p-3">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: 'radial-gradient(circle at 20% 80%, rgba(155,92,255,0.4), transparent 60%)',
          }}
        />
        <div className="relative flex items-center justify-between font-mono-code text-[9px] text-slate-400">
          <span>schema://campus_one</span>
          <span className="text-[#C4B5FD]">9 modules · RBAC</span>
        </div>
        <div className="relative grid grid-cols-3 gap-1.5">
          {modules.map((mod, i) => (
            <div
              key={mod}
              className="rounded border px-2 py-1 text-center font-mono-code text-[9px] transition-colors duration-300"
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
        <div className="relative font-mono-code text-[9px] text-slate-500">
          react · flask · mysql · 3nf
        </div>
      </div>
    )
  }

  if (type === 'proc') {
    const rows = [
      { pid: '1042', cmd: 'systemd', mem: '1.2%' },
      { pid: '2418', cmd: 'dockerd', mem: '4.8%' },
      { pid: '3190', cmd: 'uvicorn', mem: '6.1%' },
      { pid: '4081', cmd: 'proc_mon', mem: '0.4%' },
    ]
    return (
      <div className="relative flex h-36 w-full flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[#080a0f] p-3 font-mono-code text-[9.5px]">
        <div className="flex items-center justify-between text-slate-400">
          <span className="text-[#00D9FF]">/proc/[pid]/stat</span>
          <span>C++ · POSIX</span>
        </div>
        <div className="space-y-1">
          <div className="grid grid-cols-3 border-b border-white/10 pb-0.5 text-[8.5px] text-slate-500">
            <span>PID</span>
            <span>COMM</span>
            <span className="text-right">RSS</span>
          </div>
          {rows.map((r) => (
            <div key={r.pid} className="grid grid-cols-3 text-slate-200">
              <span className="text-[#9B5CFF]">{r.pid}</span>
              <span>{r.cmd}</span>
              <span className="text-right text-[#10B981]">{r.mem}</span>
            </div>
          ))}
        </div>
        <div className="text-[8.5px] text-slate-500">polling kernel process table</div>
      </div>
    )
  }

  // route optimizer
  return (
    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-lg border border-[var(--border)] bg-[#090b12]">
      <div
        className="absolute inset-0 opacity-30"
        style={{
          background: 'radial-gradient(circle at 70% 70%, rgba(16,185,129,0.34), transparent 55%)',
        }}
      />
      <svg viewBox="0 0 280 120" className="relative h-full w-full p-2">
        <g stroke="rgba(255,255,255,0.12)" strokeWidth="1.2">
          <line x1="36" y1="90" x2="95" y2="30" />
          <line x1="95" y1="30" x2="170" y2="42" />
          <line x1="95" y1="30" x2="132" y2="88" />
          <line x1="132" y1="88" x2="205" y2="85" />
          <line x1="170" y1="42" x2="244" y2="28" />
          <line x1="205" y1="85" x2="244" y2="28" />
        </g>
        <polyline
          points="36,90 132,88 170,42 244,28"
          fill="none"
          stroke="#00D9FF"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {[
          { x: 36, y: 90, c: '#10B981' },
          { x: 95, y: 30, c: '#64748B' },
          { x: 132, y: 88, c: '#9B5CFF' },
          { x: 170, y: 42, c: '#9B5CFF' },
          { x: 205, y: 85, c: '#64748B' },
          { x: 244, y: 28, c: '#00D9FF' },
        ].map((p, i) => (
          <circle key={i} cx={p.x} cy={p.y} r={i === 0 || i === 5 ? 6 : 4.5} fill={p.c} />
        ))}
      </svg>
      <div className="absolute bottom-2 left-2.5 rounded bg-black/50 px-2 py-0.5 font-mono-code text-[9px] text-[#10B981]">
        dijkstra · bellman-ford · a*
      </div>
    </div>
  )
}
