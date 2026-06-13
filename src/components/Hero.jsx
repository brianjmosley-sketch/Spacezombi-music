export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background — Future Noir alley art */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/images/future-noir.png)' }}
      />

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-space-black/70 via-space-black/50 to-space-black" />

      {/* Horizontal vignette */}
      <div className="absolute inset-0 bg-gradient-to-r from-space-black/60 via-transparent to-space-black/60" />

      {/* Scanline sweep */}
      <div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-neon-pink/30 to-transparent animate-scanline pointer-events-none"
        style={{ zIndex: 2 }}
      />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        <p className="neon-text-cyan font-display text-xs tracking-[0.6em] mb-8 uppercase animate-fade-up opacity-0"
           style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
          Transmitting from deep space
        </p>

        <h1
          className="font-display text-6xl sm:text-8xl md:text-9xl font-black tracking-wider mb-6 glitch neon-text-pink animate-glow-pulse"
          data-text="SPACEZOMBI"
        >
          SPACEZOMBI
        </h1>

        <p
          className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto mb-12 font-light leading-relaxed animate-fade-up opacity-0"
          style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}
        >
          Music from the void between worlds.
          <br />
          Cyberpunk soul drifting through neon-lit wreckage.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-up opacity-0"
          style={{ animationDelay: '0.8s', animationFillMode: 'forwards' }}
        >
          <a
            href="#music"
            className="px-10 py-4 font-display text-sm tracking-[0.25em] border neon-border-pink text-neon-pink hover:bg-neon-pink hover:text-space-black transition-all duration-300 uppercase"
          >
            Listen Now
          </a>
          <a
            href="#about"
            className="px-10 py-4 font-display text-sm tracking-[0.25em] border neon-border-cyan text-neon-cyan hover:bg-neon-cyan hover:text-space-black transition-all duration-300 uppercase"
          >
            The Entity
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 animate-bounce">
        <span className="font-display text-xs tracking-[0.3em] text-gray-600">SCROLL</span>
        <div className="w-px h-10 bg-gradient-to-b from-neon-pink/60 to-transparent" />
      </div>
    </section>
  )
}
