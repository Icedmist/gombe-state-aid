import { readLiveStreamSettings, toEmbedUrl } from '@/lib/live-stream'

export default async function LiveStreamBanner() {
  const settings = await readLiveStreamSettings()
  if (!settings.enabled || !settings.url) return null

  const embedUrl = toEmbedUrl(settings.url)

  return (
    <section id="live" className="py-16 bg-emerald-950 text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-flex items-center gap-2 text-rose-400 font-bold tracking-widest text-xs uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              Live from the summit
            </span>
            <h2 className="text-3xl md:text-4xl font-black tracking-tight">{settings.title}</h2>
          </div>
          <a
            href={settings.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center w-fit bg-rose-600 hover:bg-rose-500 text-white px-8 py-4 rounded-xl font-bold text-sm uppercase tracking-widest transition-colors"
          >
            {settings.label}
            <svg className="w-4 h-4 ml-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M13 6l6 6-6 6" />
            </svg>
          </a>
        </div>

        {embedUrl && (
          <div className="aspect-video w-full overflow-hidden rounded-2xl border border-emerald-800 bg-black shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
            <iframe
              src={embedUrl}
              title={settings.title}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
            />
          </div>
        )}
      </div>
    </section>
  )
}
