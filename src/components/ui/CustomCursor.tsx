'use client'

import { useEffect, useRef } from 'react'
import styles from './CustomCursor.module.css'

export default function CustomCursor() {
    const dotRef = useRef<HTMLDivElement>(null)
    const isPointer = useRef(false)

    useEffect(() => {
        // Don't show on touch devices
        if (window.matchMedia('(hover: none)').matches) return

        const dot = dotRef.current
        if (!dot) return

        let rafId: number
        let mouseX = -100
        let mouseY = -100

        const onMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX
            mouseY = e.clientY
        }

        const onMouseOver = (e: MouseEvent) => {
            const target = e.target as HTMLElement
            isPointer.current =
                target.closest('a, button, [data-cursor="hover"], [role="button"]') !== null
        }

        const render = () => {
            if (dot) {
                dot.style.transform = `translate(${mouseX - (isPointer.current ? 20 : 6)}px, ${mouseY - (isPointer.current ? 20 : 6)}px)`
                dot.classList.toggle(styles.expanded, isPointer.current)
            }
            rafId = requestAnimationFrame(render)
        }

        document.addEventListener('mousemove', onMouseMove, { passive: true })
        document.addEventListener('mouseover', onMouseOver, { passive: true })
        rafId = requestAnimationFrame(render)

        dot.style.opacity = '1'

        return () => {
            document.removeEventListener('mousemove', onMouseMove)
            document.removeEventListener('mouseover', onMouseOver)
            cancelAnimationFrame(rafId)
        }
    }, [])

    return <div ref={dotRef} className={styles.cursor} aria-hidden="true" />
}
