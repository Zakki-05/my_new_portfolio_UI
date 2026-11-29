import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (!canHover || window.innerWidth < 1024) return

    let mouseX = -100
    let mouseY = -100
    let trailX = -100
    let trailY = -100
    let hasMoved = false

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      if (!hasMoved) {
        hasMoved = true
        trailX = mouseX
        trailY = mouseY
        setVisible(true)
      }
      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${mouseX - 6}px, ${mouseY - 6}px, 0)`
      }
    }

    const onMouseLeave = () => setVisible(false)

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (cursorRef.current && target.closest('a, button, [role="button"]')) {
        cursorRef.current.style.width = '24px'
        cursorRef.current.style.height = '24px'
        cursorRef.current.style.background = 'rgba(34,211,238,0.3)'
      }
    }

    const onMouseOut = () => {
      if (cursorRef.current) {
        cursorRef.current.style.width = '12px'
        cursorRef.current.style.height = '12px'
        cursorRef.current.style.background = 'var(--neon-cyan)'
      }
    }

    let raf: number
    const animateTrail = () => {
      trailX += (mouseX - trailX) * 0.15
      trailY += (mouseY - trailY) * 0.15
      if (trailRef.current) {
        trailRef.current.style.transform = `translate3d(${trailX - 20}px, ${trailY - 20}px, 0)`
      }
      raf = requestAnimationFrame(animateTrail)
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    raf = requestAnimationFrame(animateTrail)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Main cursor dot — desktop hover devices only */}
      <div
        ref={cursorRef}
        className="custom-cursor hidden lg:block"
        aria-hidden="true"
        style={{
          width: '12px',
          height: '12px',
          borderRadius: '50%',
          background: 'var(--neon-cyan)',
          pointerEvents: 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9999,
          opacity: visible ? 1 : 0,
          transition: 'width 0.2s, height 0.2s, background 0.2s, opacity 0.2s',
          mixBlendMode: 'difference',
        }}
      />
      {/* Trail ring — desktop hover devices only */}
      <div
        ref={trailRef}
        className="hidden lg:block"
        aria-hidden="true"
        style={{
          width: '40px',
          height: '40px',
          borderRadius: '50%',
          border: '1px solid rgba(34,211,238,0.3)',
          pointerEvents: 'none',
          position: 'fixed',
          top: 0,
          left: 0,
          zIndex: 9998,
          opacity: visible ? 1 : 0,
          transition: 'opacity 0.2s',
        }}
      />
    </>
  )
}
