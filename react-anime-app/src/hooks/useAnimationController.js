import { useState, useCallback } from 'react'
import { animate, createSpring } from 'animejs'

export const useAnimationController = (elementRef) => {
  const [currentAnimation, setCurrentAnimation] = useState(null)
  const [animationCount, setAnimationCount] = useState(0)

  // Detener animación actual
  const stopCurrentAnimation = useCallback(() => {
    if (currentAnimation) {
      currentAnimation.pause()
      setCurrentAnimation(null)
    }
  }, [currentAnimation])

  // Animación de rebote
  const bounceAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      translateY: [
        { to: -50, duration: 300, ease: 'out(2)' },
        { to: 0, duration: 300, ease: createSpring({ stiffness: 400 }) }
      ],
      loop: true,
      loopDelay: 500
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  // Animación de pulso
  const pulseAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      scale: [
        { to: 1.3, duration: 600, ease: 'inOut(2)' },
        { to: 1, duration: 600, ease: 'inOut(2)' }
      ],
      loop: true
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  // Animación de rotación continua
  const spinAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      rotate: 360,
      duration: 2000,
      ease: 'linear',
      loop: true
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  // Animación de balanceo
  const swingAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      rotate: [
        { to: 15, duration: 500, ease: 'inOut(2)' },
        { to: -15, duration: 1000, ease: 'inOut(2)' },
        { to: 0, duration: 500, ease: 'inOut(2)' }
      ],
      loop: true,
      loopDelay: 200
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  // Animación de flotación
  const floatAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      translateY: [
        { to: -20, duration: 1500, ease: 'inOut(1)' },
        { to: 0, duration: 1500, ease: 'inOut(1)' }
      ],
      loop: true
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  // Animación de zoom
  const zoomAnimation = useCallback(() => {
    if (!elementRef.current) return
    
    stopCurrentAnimation()
    const animation = animate(elementRef.current, {
      scale: [
        { to: 0.8, duration: 800, ease: 'inOut(3)' },
        { to: 1.2, duration: 800, ease: 'inOut(3)' },
        { to: 1, duration: 400, ease: 'inOut(3)' }
      ],
      loop: true,
      loopDelay: 300
    })
    setCurrentAnimation(animation)
    setAnimationCount(prev => prev + 1)
  }, [elementRef, stopCurrentAnimation])

  return {
    animationCount,
    stopCurrentAnimation,
    animations: {
      bounce: bounceAnimation,
      pulse: pulseAnimation,
      spin: spinAnimation,
      swing: swingAnimation,
      float: floatAnimation,
      zoom: zoomAnimation
    }
  }
}
