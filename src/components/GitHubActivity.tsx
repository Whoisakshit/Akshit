import { useEffect, useState } from 'react'
import {
  ArrowUpRight,
  BookMarked,
  GitBranch,
  GitFork,
  Github,
  RefreshCw,
  Star,
  Users,
} from 'lucide-react'
import { PROFILE } from '../data/profile'
import { Reveal } from './Reveal'

interface GitHubUser {
  public_repos: number
  followers: number
  following: number
  avatar_url: string
}

interface GitHubRepo {
  id: number
  name: string
  description: string | null
  html_url: string
  language: string | null
  stargazers_count: number
  forks_count: number
  updated_at: string
  fork: boolean
}

interface ContributionDay {
  date: string
  count: number
  level: 0 | 1 | 2 | 3 | 4
}

interface ContributionResponse {
  total?: Record<string, number>
  contributions?: ContributionDay[]
}

const LANG_COLORS: Record<string, string> = {
  Python: '#3572A5',
  'C++': '#f34b7d',
  JavaScript: '#f1e05a',
  TypeScript: '#3178c6',
  Go: '#00ADD8',
  Java: '#b07219',
  HTML: '#e34c26',
  CSS: '#563d7c',
  Shell: '#89e051',
}

function formatUpdated(iso: string) {
  try {
    const diffDays = Math.floor((Date.now() - new Date(iso).getTime()) / (1000 * 60 * 60 * 24))
    if (diffDays <= 0) return 'today'
    if (diffDays === 1) return '1d ago'
    if (diffDays < 30) return `${diffDays}d ago`
    const months = Math.floor(diffDays / 30)
    if (months < 12) return `${months}mo ago`
    return `${Math.floor(months / 12)}y ago`
  } catch {
    return ''
  }
}

export function GitHubActivity() {
  const [user, setUser] = useState<GitHubUser | null>(null)
  const [repos, setRepos] = useState<GitHubRepo[]>([])
  const [totalStars, setTotalStars] = useState<number | null>(null)
  const [topLangs, setTopLangs] = useState<string[]>([])
  const [days, setDays] = useState<ContributionDay[]>([])
  const [yearTotal, setYearTotal] = useState<number | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null)

  const loadData = async () => {
    setLoading(true)
    setError(false)
    try {
      const [userRes, reposRes, contribRes] = await Promise.allSettled([
        fetch(`https://api.github.com/users/${PROFILE.contact.githubUser}`),
        fetch(`https://api.github.com/users/${PROFILE.contact.githubUser}/repos?sort=updated&per_page=100`),
        fetch(`https://github-contributions-api.jogruber.de/v4/${PROFILE.contact.githubUser}?y=last`),
      ])

      let gotAny = false

      if (userRes.status === 'fulfilled' && userRes.value.ok) {
        const u: GitHubUser = await userRes.value.json()
        setUser(u)
        gotAny = true
      }

      if (reposRes.status === 'fulfilled' && reposRes.value.ok) {
        const repoList: GitHubRepo[] = await reposRes.value.json()
        if (Array.isArray(repoList)) {
          const stars = repoList.reduce((acc, r) => acc + (r.stargazers_count || 0), 0)
          setTotalStars(stars)
          const sorted = [...repoList]
            .sort((a, b) => new Date(b.updated_at).getTime() - new Date(a.updated_at).getTime())
            .slice(0, 6)
          setRepos(sorted)

          const langCounts: Record<string, number> = {}
          repoList.forEach((r) => {
            if (r.language) langCounts[r.language] = (langCounts[r.language] || 0) + 1
          })
          setTopLangs(
            Object.entries(langCounts)
              .sort((a, b) => b[1] - a[1])
              .slice(0, 4)
              .map(([lang]) => lang),
          )
          gotAny = true
        }
      }

      if (contribRes.status === 'fulfilled' && contribRes.value.ok) {
        const data: ContributionResponse = await contribRes.value.json()
        if (data.contributions && data.contributions.length > 0) {
          setDays(data.contributions)
          const total = data.total
            ? Object.values(data.total).reduce((a, b) => a + b, 0)
            : data.contributions.reduce((a, d) => a + d.count, 0)
          setYearTotal(total)
          gotAny = true
        }
      }

      if (!gotAny) setError(true)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    loadData()
  }, [])

  const weeks: ContributionDay[][] = []
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7))
  }

  const levelColor = (level: number) => {
    switch (level) {
      case 1:
        return 'var(--heat-1)'
      case 2:
        return 'var(--heat-2)'
      case 3:
        return 'var(--heat-3)'
      case 4:
        return 'var(--heat-4)'
      default:
        return 'var(--heat-0)'
    }
  }

  return (
    <section id="github" className="full-bleed-rule scroll-mt-14 px-5 py-14 sm:px-8">
      <Reveal>
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="mb-1 font-mono-code text-[11px] uppercase tracking-[0.16em]" style={{ color: 'var(--cyan)' }}>
              05 // Open Source Pulse
            </p>
            <h2 className="font-serif-display text-[36px] leading-none sm:text-[42px]" style={{ color: 'var(--ink)' }}>
              GitHub Activity
            </h2>
          </div>

          <a
            href={PROFILE.contact.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-code text-[11.5px] transition-opacity hover:opacity-75"
            style={{ color: 'var(--ink-secondary)' }}
          >
            <Github className="h-3.5 w-3.5" />
            @{PROFILE.contact.githubUser}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>

      <Reveal delay={0.05}>
        {/* Live GitHub Stat Cards */}
        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            {
              label: 'Public Repos',
              value: user ? String(user.public_repos) : loading ? '…' : '—',
              icon: <BookMarked className="h-3.5 w-3.5" style={{ color: 'var(--accent)' }} />,
            },
            {
              label: 'Followers',
              value: user ? String(user.followers) : loading ? '…' : '—',
              icon: <Users className="h-3.5 w-3.5" style={{ color: 'var(--cyan)' }} />,
            },
            {
              label: 'Total Stars',
              value: totalStars !== null ? String(totalStars) : loading ? '…' : '—',
              icon: <Star className="h-3.5 w-3.5" style={{ color: 'var(--amber)' }} />,
            },
            {
              label: 'Yearly Contribs',
              value: yearTotal !== null ? String(yearTotal) : loading ? '…' : '—',
              icon: <GitBranch className="h-3.5 w-3.5" style={{ color: 'var(--emerald)' }} />,
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border p-3.5"
              style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
            >
              <div className="flex items-center justify-between">
                <span className="font-mono-code text-[10px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
                  {stat.label}
                </span>
                {stat.icon}
              </div>
              <p className="mt-1.5 font-mono-code text-xl font-semibold" style={{ color: 'var(--ink)' }}>
                {stat.value}
              </p>
            </div>
          ))}
        </div>

        {/* Heatmap Container */}
        <div
          className="rounded-xl border p-4 backdrop-blur-md sm:p-5"
          style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono-code text-[11px]">
            <span style={{ color: 'var(--ink-secondary)' }}>
              {hoveredDay
                ? `${hoveredDay.count} contribution${hoveredDay.count === 1 ? '' : 's'} on ${hoveredDay.date}`
                : yearTotal !== null
                  ? `${yearTotal} contributions in the last year`
                  : loading
                    ? 'Fetching live contribution graph from GitHub...'
                    : 'Live GitHub graph unavailable in this network'}
            </span>
            {topLangs.length > 0 && (
              <div className="flex flex-wrap gap-1.5">
                {topLangs.map((lang) => (
                  <span
                    key={lang}
                    className="rounded border px-1.5 py-0.5 text-[9.5px]"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    {lang}
                  </span>
                ))}
              </div>
            )}
          </div>

          {loading ? (
            <div className="flex h-28 items-center justify-center font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
              Connecting to api.github.com/users/{PROFILE.contact.githubUser}...
            </div>
          ) : weeks.length > 0 ? (
            <div className="overflow-x-auto pb-1">
              <div className="grid w-full min-w-[540px] gap-[3px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
                {weeks.map((week, wi) => (
                  <div key={wi} className="flex flex-col gap-[3px]">
                    {week.map((day) => (
                      <div
                        key={day.date}
                        onMouseEnter={() => setHoveredDay(day)}
                        onMouseLeave={() => setHoveredDay(null)}
                        className="aspect-square w-full rounded-[2px] transition-transform hover:scale-125"
                        style={{ backgroundColor: levelColor(day.level) }}
                        title={`${day.count} on ${day.date}`}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center gap-2 py-8 text-center">
              <p className="font-mono-code text-xs" style={{ color: 'var(--ink-muted)' }}>
                {error
                  ? 'Could not reach GitHub API right now (rate limit or offline).'
                  : 'No public contribution graph returned yet.'}
              </p>
              <button
                onClick={loadData}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 font-mono-code text-[11px] transition-colors hover:border-[var(--cyan)]"
                style={{ borderColor: 'var(--border-strong)', color: 'var(--cyan)' }}
              >
                <RefreshCw className="h-3 w-3" />
                Retry live fetch
              </button>
            </div>
          )}

          <div className="mt-3 flex items-center justify-between font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
            <span>source: public GitHub API (live)</span>
            <div className="flex items-center gap-1">
              <span>Less</span>
              {[0, 1, 2, 3, 4].map((lv) => (
                <span
                  key={lv}
                  className="inline-block h-2.5 w-2.5 rounded-[2px]"
                  style={{ backgroundColor: levelColor(lv) }}
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>

        {/* Live Repository Cards */}
        {repos.length > 0 && (
          <div className="mt-4">
            <div className="mb-2.5 flex items-center justify-between font-mono-code text-[10.5px] uppercase tracking-wider" style={{ color: 'var(--ink-muted)' }}>
              <span>Recent Public Repositories (live)</span>
              <span>{repos.length} shown</span>
            </div>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {repos.map((repo) => (
                <a
                  key={repo.id}
                  href={repo.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="group flex flex-col justify-between rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--cyan)]"
                  style={{ borderColor: 'var(--border)', backgroundColor: 'var(--surface)' }}
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <span className="truncate font-mono-code text-[12.5px] font-semibold" style={{ color: 'var(--ink)' }}>
                        {repo.name}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-45 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:opacity-100" style={{ color: 'var(--cyan)' }} />
                    </div>
                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-relaxed" style={{ color: 'var(--ink-secondary)' }}>
                      {repo.description || 'Active repository by Akshit Khurana.'}
                    </p>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between gap-2 font-mono-code text-[10px]" style={{ color: 'var(--ink-muted)' }}>
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: (repo.language && LANG_COLORS[repo.language]) || 'var(--accent)' }}
                      />
                      {repo.language || 'Code'}
                    </span>

                    <div className="flex items-center gap-2.5">
                      <span className="inline-flex items-center gap-0.5">
                        <Star className="h-3 w-3" />
                        {repo.stargazers_count}
                      </span>
                      <span className="inline-flex items-center gap-0.5">
                        <GitFork className="h-3 w-3" />
                        {repo.forks_count}
                      </span>
                      <span>{formatUpdated(repo.updated_at)}</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        )}
      </Reveal>
    </section>
  )
}
