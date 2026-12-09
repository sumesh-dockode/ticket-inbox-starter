'use client'

import { useEffect, useState } from 'react'
import { api } from '@/lib/api'

// Shows how many open tickets the team has. Refreshes every 15 seconds.
export function InboxBadge() {
  const [open, setOpen] = useState<number | null>(null)

  useEffect(() => {
    const load = () =>
      api<{ open: number }>('/tickets/inbox-count')
        .then((d) => setOpen(d.open))
        .catch(() => setOpen(null))
    load()
    const timer = setInterval(load, 15_000)
    return () => clearInterval(timer)
  }, [])

  return <span className="pill">{open ?? '–'}</span>
}
