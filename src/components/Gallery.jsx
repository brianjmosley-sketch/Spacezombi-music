import { useState } from 'react'

const images = [
  { src: '/images/future-noir.png', alt: 'Future Noir — neon alley transmission', featured: true },
  { src: '/images/portrait.webp', alt: 'The entity — portrait' },
  { src: '/images/moon.png', alt: 'Lunar dispatch — moonscape' },
  { src: '/images/beach.png', alt: 'Tidal static — beach at dusk' },
  { src: '/images/chicago.png', alt: 'Chicago — elevated signals' },
  { src: '/images/nba.png', alt: 'Courtside — the entity observes' },
  { src: '/images/lunar-chair.jpg', alt: 'Lunar lounge — transmission received' },
]

export default function Gallery() {
  const [lightbox, setLightbox] = useState(null)

  return (
    <section id="gallery" className="py-28 px-6">
      <div className="max-w-6xl mx-auto">
        <p className="section-label">// Visual Transmissions</p>
        <h2 className="section-heading">
          THE <span className="neon-text-pink">GALLERY</span>
        </h2>

        {/* Masonry-style grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {images.map(({ src, alt, featured }, i) => (
            <button
              key={src}
              onClick={() => setLightbox(i)}
              className={`group relative overflow-hidden border border-white/10 hover:border-neon-pink/50 transition-all duration-300 cursor-pointer text-left ${
                featured ? 'col-span-2 md:col-span-1 row-span-2' : ''
              }`}
            >
              <img
                src={src}
                alt={alt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                style={{
                  aspectRatio: featured ? '1/1' : '1/1',
                  filter: 'saturate(1.05)',
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="font-display text-xs tracking-widest text-neon-cyan leading-tight">{alt}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-50 bg-space-black/95 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setLightbox(null)}
        >
          <button
            className="absolute top-6 right-6 font-display text-xs tracking-widest text-gray-500 hover:text-neon-pink transition-colors"
            onClick={() => setLightbox(null)}
          >
            [ CLOSE ]
          </button>

          <div className="relative max-w-4xl w-full" onClick={e => e.stopPropagation()}>
            <div className="border border-neon-pink/30 overflow-hidden">
              <img
                src={images[lightbox].src}
                alt={images[lightbox].alt}
                className="w-full object-contain max-h-[80vh]"
              />
            </div>
            <p className="mt-4 font-display text-xs tracking-[0.3em] text-neon-cyan text-center">
              {images[lightbox].alt.toUpperCase()}
            </p>

            {/* Prev / Next */}
            <div className="absolute inset-y-0 left-0 flex items-center -translate-x-full pl-4">
              <button
                className="font-display text-gray-600 hover:text-neon-pink transition-colors text-xs tracking-widest"
                onClick={() => setLightbox((lightbox - 1 + images.length) % images.length)}
              >
                ← PREV
              </button>
            </div>
            <div className="absolute inset-y-0 right-0 flex items-center translate-x-full pr-4">
              <button
                className="font-display text-gray-600 hover:text-neon-pink transition-colors text-xs tracking-widest"
                onClick={() => setLightbox((lightbox + 1) % images.length)}
              >
                NEXT →
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
