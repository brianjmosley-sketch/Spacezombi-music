// ─── UPDATE THESE with real links once available ─────────────────────────────
const SPOTIFY_ARTIST_URL = 'https://open.spotify.com/artist/REPLACE_ARTIST_ID'
const APPLE_MUSIC_URL = 'https://music.apple.com/us/artist/REPLACE'
const TIKTOK_URL = 'https://tiktok.com/@REPLACE'

// Spotify embed: swap 'track/TRACK_ID' or 'album/ALBUM_ID' below
const SPOTIFY_EMBED_ID = null // e.g. 'track/4uLU6hMCjMI75M1A2tKUQC'
// ─────────────────────────────────────────────────────────────────────────────

const releases = [
  {
    title: 'FUTURE NOIR',
    type: 'Single',
    cover: '/images/future-noir.png',
    description: 'Neon-drenched and decayed — a signal from the alley between worlds.',
    spotify: SPOTIFY_ARTIST_URL,
    appleMusic: APPLE_MUSIC_URL,
  },
  {
    title: 'LUNAR DISPATCH',
    type: 'Single',
    cover: '/images/moon.png',
    description: 'Transmitted from the surface. Trash cans glowing. The cat watches.',
    spotify: SPOTIFY_ARTIST_URL,
    appleMusic: APPLE_MUSIC_URL,
  },
  {
    title: 'TIDAL STATIC',
    type: 'Single',
    cover: '/images/beach.png',
    description: 'Where the neon tide meets a dying sun. Somewhere warm. Somewhere wrong.',
    spotify: SPOTIFY_ARTIST_URL,
    appleMusic: APPLE_MUSIC_URL,
  },
]

const platforms = [
  { name: 'Spotify', url: SPOTIFY_ARTIST_URL },
  { name: 'Apple Music', url: APPLE_MUSIC_URL },
  { name: 'TikTok', url: TIKTOK_URL },
]

export default function Music() {
  return (
    <section id="music" className="py-28 px-6 bg-space-dark">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">// Transmissions</p>
        <h2 className="section-heading">
          THE <span className="neon-text-pink">MUSIC</span>
        </h2>

        {/* Spotify embed — renders when SPOTIFY_EMBED_ID is set */}
        {SPOTIFY_EMBED_ID && (
          <div className="mb-16 border border-neon-pink/30 overflow-hidden">
            <iframe
              src={`https://open.spotify.com/embed/${SPOTIFY_EMBED_ID}?utm_source=generator&theme=0`}
              width="100%"
              height="152"
              frameBorder="0"
              allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
              loading="lazy"
              title="Spacezombi on Spotify"
            />
          </div>
        )}

        {/* Release cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {releases.map(({ title, type, cover, description, spotify, appleMusic }) => (
            <div
              key={title}
              className="group border border-white/10 hover:border-neon-pink/40 bg-space-gray/40 overflow-hidden transition-all duration-300"
            >
              <div className="relative overflow-hidden aspect-square">
                <img
                  src={cover}
                  alt={title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  style={{ filter: 'saturate(1.1)' }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-black/90 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4">
                  <span className="font-display text-neon-cyan text-xs tracking-[0.3em]">{type}</span>
                  <h3 className="font-display text-white font-bold text-lg tracking-wide mt-1">{title}</h3>
                </div>
              </div>
              <div className="p-4">
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{description}</p>
                <div className="flex gap-3">
                  <a
                    href={spotify}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 font-display text-xs tracking-widest text-neon-pink border border-neon-pink/40 hover:bg-neon-pink hover:text-space-black transition-all duration-300"
                  >
                    SPOTIFY
                  </a>
                  <a
                    href={appleMusic}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 text-center py-2 font-display text-xs tracking-widest text-neon-cyan border border-neon-cyan/40 hover:bg-neon-cyan hover:text-space-black transition-all duration-300"
                  >
                    APPLE
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Platform links */}
        <div className="border-t border-white/5 pt-12">
          <p className="font-display text-xs tracking-[0.4em] text-gray-600 mb-6">AVAILABLE ON</p>
          <div className="flex flex-wrap gap-4">
            {platforms.map(({ name, url }) => (
              <a
                key={name}
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="px-8 py-3 font-display text-xs tracking-[0.3em] text-gray-400 border border-white/10 hover:border-neon-pink/50 hover:text-neon-pink bg-space-gray/30 transition-all duration-300"
              >
                {name.toUpperCase()}
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
