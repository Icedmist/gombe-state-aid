import { prisma } from '@/lib/prisma'

export const LIVE_STREAM_KEYS = {
  url: 'liveStreamUrl',
  title: 'liveStreamTitle',
  label: 'liveStreamLabel',
  enabled: 'liveStreamEnabled',
} as const

export type LiveStreamSettings = {
  url: string
  title: string
  label: string
  enabled: boolean
}

export const EMPTY_LIVE_STREAM: LiveStreamSettings = {
  url: '',
  title: 'Watch the summit live',
  label: 'Watch live',
  enabled: false,
}

/** Only http(s) links are accepted, so admin-entered values cannot inject javascript: URLs. */
export function sanitizeStreamUrl(value: string | null | undefined): string {
  if (!value) return ''
  try {
    const parsed = new URL(value.trim())
    return parsed.protocol === 'http:' || parsed.protocol === 'https:' ? parsed.toString() : ''
  } catch {
    return ''
  }
}

export function toEmbedUrl(value: string | null | undefined): string | null {
  const url = sanitizeStreamUrl(value)
  if (!url) return null

  try {
    const parsed = new URL(url)
    const host = parsed.hostname.replace(/^www\./, '')

    if (host === 'youtu.be') {
      const id = parsed.pathname.slice(1).split('/')[0]
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null
    }
    if (host === 'youtube.com' || host === 'm.youtube.com' || host === 'youtube-nocookie.com') {
      const id = parsed.searchParams.get('v') || parsed.pathname.match(/^\/(?:embed|live|shorts)\/([^/?#]+)/)?.[1]
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : null
    }
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      const id = parsed.pathname.match(/(?:^|\/)(?:video\/)?(\d+)/)?.[1]
      return id ? `https://player.vimeo.com/video/${id}` : null
    }
  } catch {
    return null
  }
  return null
}

export async function readLiveStreamSettings(): Promise<LiveStreamSettings> {
  try {
    const rows = await prisma.siteSettings.findMany({
      where: { key: { in: Object.values(LIVE_STREAM_KEYS) } },
      select: { key: true, value: true },
    })
    const values = new Map(rows.map((row) => [row.key, row.value]))
    return {
      url: sanitizeStreamUrl(values.get(LIVE_STREAM_KEYS.url)),
      title: values.get(LIVE_STREAM_KEYS.title)?.trim() || EMPTY_LIVE_STREAM.title,
      label: values.get(LIVE_STREAM_KEYS.label)?.trim() || EMPTY_LIVE_STREAM.label,
      enabled: values.get(LIVE_STREAM_KEYS.enabled) === 'true',
    }
  } catch {
    return EMPTY_LIVE_STREAM
  }
}
