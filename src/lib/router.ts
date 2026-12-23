import { useCallback, useEffect, useState } from 'react'

export function normalizePath(pathname: string): string {
  if (!pathname || pathname === '/') return '/'
  const cleaned = pathname.replace(/\/+$/, '')
  return cleaned || '/'
}

export function useRoute() {
  const [path, setPath] = useState<string>(() =>
    typeof window !== 'undefined' ? normalizePath(window.location.pathname) : '/',
  )

  useEffect(() => {
    const onPop = () => {
      setPath(normalizePath(window.location.pathname))
    }
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const navigate = useCallback((to: string) => {
    const [rawPath, hash] = to.split('#')
    const targetPath = normalizePath(rawPath || '/')
    const currentPath = normalizePath(window.location.pathname)

    if (targetPath !== currentPath) {
      window.history.pushState({}, '', targetPath + (hash ? `#${hash}` : ''))
      setPath(targetPath)
    }

    if (hash) {
      setTimeout(() => {
        const el = document.getElementById(hash)
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
      }, 60)
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    }
  }, [])

  return { path, navigate }
}
