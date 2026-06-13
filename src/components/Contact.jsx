// ─── UPDATE THESE with real social/contact links ──────────────────────────────
const socials = [
  { label: 'SPOTIFY', url: 'https://open.spotify.com/artist/REPLACE_ARTIST_ID' },
  { label: 'APPLE MUSIC', url: 'https://music.apple.com/us/artist/REPLACE' },
  { label: 'TIKTOK', url: 'https://tiktok.com/@REPLACE' },
  { label: 'INSTAGRAM', url: 'https://instagram.com/REPLACE' },
]

const BOOKING_EMAIL = 'booking@spacezombi.com' // Replace with real email
// ─────────────────────────────────────────────────────────────────────────────

export default function Contact() {
  return (
    <section id="contact" className="py-28 px-6 bg-space-dark">
      <div className="max-w-4xl mx-auto">
        <p className="section-label">// Establish Contact</p>
        <h2 className="section-heading">
          SIGNAL <span className="neon-text-pink">DETECTED</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16 mb-20">
          {/* Booking */}
          <div>
            <h3 className="font-display text-lg tracking-widest text-white mb-4">BOOKINGS & COLLABS</h3>
            <p className="text-gray-500 leading-relaxed mb-6">
              For bookings, collaborations, sync licensing, or transmissions from across the void —
              reach out directly.
            </p>
            <a
              href={`mailto:${BOOKING_EMAIL}`}
              className="inline-block font-display text-xs tracking-[0.3em] text-neon-pink border border-neon-pink/40 px-6 py-3 hover:bg-neon-pink hover:text-space-black transition-all duration-300"
            >
              SEND TRANSMISSION
            </a>
          </div>

          {/* Socials */}
          <div>
            <h3 className="font-display text-lg tracking-widest text-white mb-4">FOLLOW THE SIGNAL</h3>
            <div className="flex flex-col gap-3">
              {socials.map(({ label, url }) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between border border-white/10 hover:border-neon-cyan/40 px-5 py-3 bg-space-gray/20 hover:bg-space-gray/40 transition-all duration-300"
                >
                  <span className="font-display text-xs tracking-[0.3em] text-gray-500 group-hover:text-neon-cyan transition-colors">
                    {label}
                  </span>
                  <span className="text-gray-700 group-hover:text-neon-cyan transition-colors text-xs">→</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/5 pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="font-display text-xs tracking-[0.3em] text-gray-700 animate-flicker neon-text-pink">
            SPACEZOMBI
          </span>
          <p className="font-display text-xs tracking-[0.2em] text-gray-700">
            © {new Date().getFullYear()} SPACEZOMBI — ALL TRANSMISSIONS RESERVED
          </p>
        </div>
      </div>
    </section>
  )
}
