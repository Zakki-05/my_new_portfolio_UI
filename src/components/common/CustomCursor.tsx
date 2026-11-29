import { useEffect, useRef } from 'react'

export default function CustomCursor() {
  const cursorRef = useRef<HTMLDivElement>(null)
  const trailRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Only show on desktop
    if (window.innerWidth < 1024) return
    if (window.matchMedia('(pointer: coarse)').matches) return

    const cursor = cursorRef.current
    const trail = trailRef.current
    if (!cursor || !trail) return

    let mouseX = 0, mouseY = 0
    let trailX = 0, trailY = 0

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX
      mouseY = e.clientY
      cursor.style.transform = `translate(${mouseX - 6}px, ${mouseY - 6}px)`
    }

    const onMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('a, button, [role="button"]')) {
        cursor.style.width = '24px'
        cursor.style.height = '24px'
        cursor.style.background = 'rgba(34,211,238,0.3)'
      }
    }

    const onMouseOut = () => {
      cursor.style.width = '12px'
      cursor.style.height = '12px'
      cursor.style.background = 'var(--neon-cyan)'
    }

    const animate = () => {
      trailX += (mouseX - trailX) * 0.1
      trailY += (mouseY - trailY) * 0.1
      trail.style.transform = `translate(${trailX - 20}px, ${trailY - 20}px)`
      requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseOver)
    document.addEventListener('mouseout', onMouseOut)
    const raf = requestAnimationFrame(animate)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseOver)
      document.removeEventListener('mouseout', onMouseOut)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <>
      {/* Main cursor dot — desktop only */}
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
          transition: 'width 0.2s, height 0.2s, background 0.2s',
          mixBlendMode: 'difference',
        }}
      />
      {/* Trail ring — desktop only */}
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
        }}
      />
    </>
  )
}
