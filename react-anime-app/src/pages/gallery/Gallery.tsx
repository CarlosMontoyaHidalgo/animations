import React, { useRef, useEffect } from 'react'
import { animate, createSpring } from 'animejs'
import './Gallery.css'

const Gallery: React.FC = () => {
  const gallery1Ref = useRef<HTMLDivElement>(null)
  const gallery2Ref = useRef<HTMLDivElement>(null)
  const gallery3Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Animación para la primera galería
    if (gallery1Ref.current) {
      animate(gallery1Ref.current.children, {
        translateY: [-30, 0],
        opacity: [0, 1],
        delay: (el, i) => i * 100,
        duration: 800,
        ease: createSpring({ stiffness: 200 })
      })
    }

    // Animación para la segunda galería
    if (gallery2Ref.current) {
      animate(gallery2Ref.current.children, {
        scale: [0, 1],
        rotate: [180, 0],
        delay: (el, i) => i * 150,
        duration: 1000,
        ease: 'out(3)'
      })
    }

    // Animación para la tercera galería
    if (gallery3Ref.current) {
      animate(gallery3Ref.current.children, {
        translateX: [-100, 0],
        opacity: [0, 1],
        delay: (el, i) => i * 80,
        duration: 600,
        ease: 'out(2)'
      })
    }
  }, [])

  const galleryItems1 = [
    { emoji: '🌟', title: 'Starlight', description: 'Twinkling animation' },
    { emoji: '🔥', title: 'Fire', description: 'Burning effect' },
    { emoji: '💧', title: 'Water Drop', description: 'Fluid motion' },
    { emoji: '⚡', title: 'Lightning', description: 'Electric pulse' },
    { emoji: '🌈', title: 'Rainbow', description: 'Color transition' },
    { emoji: '🎭', title: 'Theater', description: 'Dramatic effect' }
  ]

  const galleryItems2 = [
    { emoji: '🎯', title: 'Target', description: 'Precision animation' },
    { emoji: '🎪', title: 'Circus', description: 'Playful bounce' },
    { emoji: '🎨', title: 'Art', description: 'Creative flow' },
    { emoji: '🎵', title: 'Music', description: 'Rhythmic beat' },
    { emoji: '🎮', title: 'Gaming', description: 'Interactive fun' },
    { emoji: '🎊', title: 'Celebration', description: 'Festive motion' }
  ]

  const galleryItems3 = [
    { emoji: '🚀', title: 'Rocket', description: 'Launch sequence' },
    { emoji: '🌍', title: 'Earth', description: 'Orbital motion' },
    { emoji: '🌙', title: 'Moon', description: 'Lunar cycle' },
    { emoji: '⭐', title: 'Star', description: 'Stellar shine' },
    { emoji: '🛸', title: 'UFO', description: 'Hover effect' },
    { emoji: '🌌', title: 'Galaxy', description: 'Cosmic swirl' }
  ]

  return (
    <div className="gallery-page">
      <div className="gallery-header">
        <h1>Animation Gallery</h1>
        <p>A showcase of different animation styles and effects</p>
      </div>

      <section className="gallery-section">
        <h2>✨ Fade & Rise Collection</h2>
        <div ref={gallery1Ref} className="gallery-grid">
          {galleryItems1.map((item, index) => (
            <div key={index} className="gallery-item fade-rise">
              <div className="item-emoji">{item.emoji}</div>
              <div className="item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-section">
        <h2>🌀 Scale & Rotate Collection</h2>
        <div ref={gallery2Ref} className="gallery-grid">
          {galleryItems2.map((item, index) => (
            <div key={index} className="gallery-item scale-rotate">
              <div className="item-emoji">{item.emoji}</div>
              <div className="item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="gallery-section">
        <h2>⚡ Slide & Fade Collection</h2>
        <div ref={gallery3Ref} className="gallery-grid">
          {galleryItems3.map((item, index) => (
            <div key={index} className="gallery-item slide-fade">
              <div className="item-emoji">{item.emoji}</div>
              <div className="item-content">
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="gallery-footer">
        <p>Each section demonstrates different entrance animations powered by Anime.js</p>
      </div>
    </div>
  )
}

export default Gallery
