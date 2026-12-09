import type { NextRequest } from 'next/server'
import { api } from '@/lib/api'
import type { TicketPage } from '@/lib/types'

// Simple memo so we don't hammer the API while the user types.
const cache = new Map<string, TicketPage>()

export async function GET(request: NextRequest) {
  const q = request.nextUrl.searchParams.get('q') ?? ''

  const hit = cache.get(q)
  if (hit) return Response.json(hit)

  const data = await api<TicketPage>(`/tickets?q=${encodeURIComponent(q)}&limit=5`)
  cache.set(q, data)
  return Response.json(data)
}
