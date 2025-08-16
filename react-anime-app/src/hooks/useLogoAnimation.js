import { useState, useEffect, useCallback } from 'react'
import { animate, createDraggable, createSpring } from 'animejs'

export const useLogoAnimation = (logoRef) => {
  const [rotations, setRotations] = useState(0)

  // Inicializar animaciones cuando el componente se monta
  useEffect(() => {
    if (!logoRef.current) return

    // Animación de escala en bucle
    const scaleAnimation = animate(logoRef.current, {
      scale: [
        { to: 1.25, ease: 'inOut(3)', duration: 200 },
        { to: 1, ease: createSpring({ stiffness: 300 }) }
      ],
      loop: true,
      loopDelay: 250,
    })

    // Hacer el logo arrastrable
    const draggable = createDraggable(logoRef.current, {
      container: [0, 0, 0, 0],
      releaseEase: createSpring({ stiffness: 200 })
    })

    // Función de limpieza
    return () => {
      scaleAnimation.pause()
      // Nota: Anime.js no tiene un método directo para destruir draggable
    }
  }, [logoRef])

  // Función para rotar el logo
  const rotateLogo = useCallback(() => {
    if (!logoRef.current) return
    
    const newRotations = rotations + 1
    setRotations(newRotations)
    
    animate(logoRef.current, {
      rotate: newRotations * 360,
      ease: 'out(4)',
      duration: 1500,
    })
  }, [rotations, logoRef])

  // Función para resetear rotaciones
  const resetRotations = useCallback(() => {
    setRotations(0)
    if (logoRef.current) {
      animate(logoRef.current, {
        rotate: 0,
        ease: 'out(4)',
        duration: 1000,
      })
    }
  }, [logoRef])

  return {
    rotations,
    rotateLogo,
    resetRotations
  }
}
