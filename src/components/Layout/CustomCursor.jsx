import { useEffect, useRef, useCallback } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

const TRAIL_COUNT = 12

export default function CustomCursor() {
  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const dotX = useMotionValue(-100)
  const dotY = useMotionValue(-100)
  const scale = useMotionValue(1)

  const springConfig = { damping: 25, stiffness: 200, mass: 0.5 }
  const cursorXSpring = useSpring(cursorX, springConfig)
  const cursorYSpring = useSpring(cursorY, springConfig)
  const scaleSpring = useSpring(scale, { damping: 20, stiffness: 300 })

  const isHovering = useRef(false)
  const trailRefs = useRef([])
  const trailPositions = useRef(Array.from({ length: TRAIL_COUNT }, () => ({ x: -100, y: -100 })))
  const mousePos = useRef({ x: -100, y: -100 })
  const animFrameRef = useRef(null)
  const glowRef = useRef(null)

  const animateTrail = useCallback(() => {
    const { x, y } = mousePos.current

    // Update glow spotlight position
    if (glowRef.current) {
      glowRef.current.style.left = `${x}px`
      glowRef.current.style.top = `${y}px`
    }

    // Each trail point follows the previous one with delay
    for (let i = TRAIL_COUNT - 1; i > 0; i--) {
      trailPositions.current[i].x += (trailPositions.current[i - 1].x - trailPositions.current[i].x) * 0.35
      trailPositions.current[i].y += (trailPositions.current[i - 1].y - trailPositions.current[i].y) * 0.35
    }
    trailPositions.current[0].x += (x - trailPositions.current[0].x) * 0.5
    trailPositions.current[0].y += (y - trailPositions.current[0].y) * 0.5

    // Apply positions to DOM
    trailRefs.current.forEach((el, i) => {
      if (!el) return
      const pos = trailPositions.current[i]
      el.style.transform = `translate(${pos.x}px, ${pos.y}px)`
    })

    animFrameRef.current = requestAnimationFrame(animateTrail)
  }, [])

  useEffect(() => {
    const moveCursor = (e) => {
      cursorX.set(e.clientX - 20)
      cursorY.set(e.clientY - 20)
      dotX.set(e.clientX - 4)
      dotY.set(e.clientY - 4)
      mousePos.current = { x: e.clientX, y: e.clientY }
    }

    const handleMouseOver = (e) => {
      const target = e.target
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'pointer'
      ) {
        if (!isHovering.current) {
          isHovering.current = true
          scale.set(2)
        }
      }
    }

    const handleMouseOut = (e) => {
      const target = e.target
      if (
        target.tagName === 'A' ||
        target.tagName === 'BUTTON' ||
        target.closest('a') ||
        target.closest('button') ||
        target.dataset.cursor === 'pointer'
      ) {
        isHovering.current = false
        scale.set(1)
      }
    }

    window.addEventListener('mousemove', moveCursor)
    document.addEventListener('mouseover', handleMouseOver)
    document.addEventListener('mouseout', handleMouseOut)

    animFrameRef.current = requestAnimationFrame(animateTrail)

    return () => {
      window.removeEventListener('mousemove', moveCursor)
      document.removeEventListener('mouseover', handleMouseOver)
      document.removeEventListener('mouseout', handleMouseOut)
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current)
    }
  }, [cursorX, cursorY, dotX, dotY, scale, animateTrail])

  // Hide on touch devices
  const isTouchDevice = typeof window !== 'undefined' && 'ontouchstart' in window

  if (isTouchDevice) return null

  return (
    <>
      {/* Glow spotlight - large ambient light that follows cursor */}
      <div
        ref={glowRef}
        className="fixed pointer-events-none z-[9990] hidden md:block"
        style={{
          width: 400,
          height: 400,
          marginLeft: -200,
          marginTop: -200,
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(0,240,255,0.07) 0%, rgba(168,85,247,0.03) 40%, transparent 70%)',
          filter: 'blur(20px)',
          transition: 'left 0.08s ease-out, top 0.08s ease-out',
          left: -200,
          top: -200,
        }}
      />

      {/* Light trail - fading dots behind cursor */}
      {Array.from({ length: TRAIL_COUNT }).map((_, i) => (
        <div
          key={i}
          ref={(el) => (trailRefs.current[i] = el)}
          className="fixed top-0 left-0 pointer-events-none z-[9995] hidden md:block"
          style={{
            width: Math.max(3, 10 - i * 0.7),
            height: Math.max(3, 10 - i * 0.7),
            marginLeft: -(Math.max(3, 10 - i * 0.7)) / 2,
            marginTop: -(Math.max(3, 10 - i * 0.7)) / 2,
            borderRadius: '50%',
            background: i < 4
              ? `rgba(0, 240, 255, ${0.6 - i * 0.12})`
              : `rgba(168, 85, 247, ${0.4 - (i - 4) * 0.05})`,
            boxShadow: i < 3
              ? `0 0 ${12 - i * 3}px rgba(0, 240, 255, ${0.4 - i * 0.1})`
              : 'none',
            willChange: 'transform',
          }}
        />
      ))}

      {/* Outer ring */}
      <motion.div
        className="fixed top-0 left-0 w-10 h-10 rounded-full border border-neon/50 pointer-events-none z-[9999] mix-blend-difference hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          scale: scaleSpring,
        }}
      />
      {/* Inner dot */}
      <motion.div
        className="fixed top-0 left-0 w-2 h-2 rounded-full bg-neon pointer-events-none z-[9999] hidden md:block"
        style={{
          x: dotX,
          y: dotY,
        }}
      />
    </>
  )
}
