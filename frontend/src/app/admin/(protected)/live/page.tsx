import { readLiveStreamSettings } from '@/lib/live-stream'
import LiveStreamManager from './LiveStreamManager'

export const dynamic = 'force-dynamic'

export default async function AdminLiveStream() {
  const settings = await readLiveStreamSettings()
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Live Video Feed</h2>
        <p className="text-sm text-gray-500">Set the stream link that visitors see on the homepage.</p>
      </div>
      <LiveStreamManager initial={settings} />
    </div>
  )
}
