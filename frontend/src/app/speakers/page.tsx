import { prisma } from '@/lib/prisma'

export const dynamic = 'force-dynamic'

export default async function Speakers() {
  const speakers = await prisma.speaker.findMany({
    where: { published: true },
    orderBy: [{ order: 'asc' }, { createdAt: 'desc' }],
  })

  return (
    <div className="bg-milk py-24 min-h-screen">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8 border-b border-gray-100 pb-12">
          <div className="max-w-3xl">
            <span className="text-red-600 font-bold tracking-widest text-sm uppercase mb-3 block">Delegation</span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 tracking-tight leading-tight">
              Summit Speakers &<br />Special Guests
            </h1>
          </div>
          <p className="text-lg text-gray-500 max-w-md font-light">
            Hear from leading experts, policymakers, and community leaders driving the TB-HIV response forward across the state and nation.
          </p>
        </div>

        {speakers.length === 0 ? (
          <div className="bg-white rounded-2xl border border-gray-100 p-12 text-center">
            <p className="text-lg text-slate-500 font-medium">Speaker announcements are coming soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {speakers.map((speaker) => (
              <article key={speaker.id} className="group block">
                <div className="aspect-[3/4] bg-gray-100 relative overflow-hidden mb-6 rounded-sm">
                  <img
                    src={speaker.photoUrl || `https://ui-avatars.com/api/?name=${encodeURIComponent(speaker.name)}&background=0A2518&color=fff&size=512`}
                    alt={speaker.name}
                    className="object-cover w-full h-full filter grayscale group-hover:grayscale-0 transition-all duration-700 transform group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  {speaker.category && (
                    <div className="absolute top-4 left-4 bg-red-600 text-[#0A2518] text-[10px] font-black px-3 py-1 uppercase tracking-widest">
                      {speaker.category}
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-xl font-extrabold text-gray-900 group-hover:text-red-700 transition-colors mb-1">{speaker.name}</h3>
                  {speaker.title && <p className="text-sm text-gray-500 font-medium mb-2">{speaker.title}</p>}
                  <div className="h-px w-8 bg-red-600 mb-2 transition-all duration-300 group-hover:w-full"></div>
                  {speaker.organization && (
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0A2518]">{speaker.organization}</p>
                  )}
                  {speaker.biography && (
                    <p className="text-sm text-gray-500 mt-3 line-clamp-3">{speaker.biography}</p>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
