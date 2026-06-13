const stats = [
  { label: 'GENRE', value: 'Cyberpunk / Electronic' },
  { label: 'ORIGIN', value: 'Deep Space' },
  { label: 'STATUS', value: 'Transmitting' },
  { label: 'COMPANION', value: 'The Cat' },
]

export default function About() {
  return (
    <section id="about" className="py-28 px-6">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 lg:gap-24 items-center">
        {/* Portrait */}
        <div className="relative order-2 md:order-1">
          <div className="absolute -inset-2 bg-gradient-to-br from-neon-pink/20 to-neon-cyan/10 blur-2xl rounded-sm" />
          <div className="relative border border-neon-pink/30 overflow-hidden">
            <img
              src="/images/portrait.webp"
              alt="Spacezombi — the entity"
              className="w-full object-cover"
              style={{ filter: 'saturate(1.15) contrast(1.05)' }}
            />
            {/* Scanline overlay on image */}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-pink/5 to-transparent pointer-events-none" />
          </div>
          {/* Corner accents */}
          <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-neon-cyan -translate-x-1 -translate-y-1" />
          <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-neon-cyan translate-x-1 translate-y-1" />
        </div>

        {/* Text */}
        <div className="order-1 md:order-2">
          <p className="section-label">// Entity Profile</p>
          <h2 className="section-heading">
            THE <span className="neon-text-pink">ENTITY</span>
          </h2>

          <div className="space-y-5 text-gray-400 text-lg leading-relaxed mb-10">
            <p>
              SPACEZOMBI is a cyberpunk music entity — part decayed astronaut, part signal lost in the void.
              The suit is damaged. The wires pulse. The music keeps transmitting.
            </p>
            <p>
              Wandering neon-drenched alleys, moonscapes, and the spaces between worlds, SPACEZOMBI broadcasts
              from somewhere between the living and the dead — always accompanied by a cat that knows too much.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {stats.map(({ label, value }) => (
              <div key={label} className="border border-white/10 bg-space-dark/60 p-4">
                <p className="font-display text-neon-pink text-xs tracking-[0.3em] mb-1">{label}</p>
                <p className="text-white font-light">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
