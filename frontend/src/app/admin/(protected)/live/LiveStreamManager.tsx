'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { updateLiveStreamSettings } from '@/actions/admin'
import type { LiveStreamSettings } from '@/lib/live-stream'

const input = 'w-full rounded-lg border border-gray-300 p-2.5 bg-gray-50 text-sm focus:border-emerald-500 focus:ring-emerald-500'

export default function LiveStreamManager({ initial }: { initial: LiveStreamSettings }) {
  const router = useRouter()
  const [data, setData] = useState(initial)
  const [saving, setSaving] = useState(false)
  const [message, setMessage] = useState('')

  const set = (key: keyof LiveStreamSettings, value: string | boolean) =>
    setData((d) => ({ ...d, [key]: value }))

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setMessage('')
    const result = await updateLiveStreamSettings(data)
    setSaving(false)
    setMessage(result.success ? 'Saved. The homepage is updated.' : result.error || 'Could not save.')
    if (result.success) router.refresh()
  }

  return (
    <div className="bg-white rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-gray-100 p-6 max-w-3xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label className="block text-xs font-bold text-gray-600 mb-1">Video feed URL</label>
          <input
            type="url"
            value={data.url}
            onChange={(e) => set('url', e.target.value)}
            placeholder="https://www.youtube.com/watch?v=... or https://vimeo.com/..."
            className={input}
          />
          <p className="text-[11px] text-gray-500 mt-1">
            YouTube and Vimeo links are embedded automatically. Any other http(s) link shows as a &quot;watch live&quot; button.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Heading</label>
            <input value={data.title} onChange={(e) => set('title', e.target.value)} className={input} />
          </div>
          <div>
            <label className="block text-xs font-bold text-gray-600 mb-1">Button label</label>
            <input value={data.label} onChange={(e) => set('label', e.target.value)} className={input} />
          </div>
        </div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-700">
          <input
            type="checkbox"
            checked={data.enabled}
            onChange={(e) => set('enabled', e.target.checked)}
            className="rounded text-emerald-600"
          />
          Show the live feed on the homepage
        </label>
        {message && (
          <div className={`p-2.5 rounded-lg text-sm font-semibold ${message.startsWith('Saved') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
            {message}
          </div>
        )}
        <button
          type="submit"
          disabled={saving}
          className="bg-emerald-950 hover:bg-emerald-900 text-white font-bold py-2.5 px-6 rounded-xl text-sm uppercase tracking-widest disabled:opacity-60"
        >
          {saving ? 'Saving...' : 'Save live feed'}
        </button>
      </form>
    </div>
  )
}
