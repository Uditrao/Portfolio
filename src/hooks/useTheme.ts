'use client'

import { useEffect, useState, useCallback } from 'react'

type Theme = 'dark' | 'light'

const STYLE_ID = 'theme-view-transition'

/**
 * Injects (or replaces) a <style> tag with the circle-reveal keyframe.
 * The origin (cx, cy) is the button's center in viewport pixels —
 * passed from ThemeToggle so the circle always starts from the exact button.
 */
function injectTransitionCSS(cx: number, cy: number) {
    let el = document.getElementById(STYLE_ID) as HTMLStyleElement | null
    if (!el) {
        el = document.createElement('style')
        el.id = STYLE_ID
        document.head.appendChild(el)
    }
    el.textContent = `
        /* Group controls the overall transition lifetime — must match keyframe duration */
        ::view-transition-group(root) {
            animation-duration: 1s;
            animation-timing-function: cubic-bezier(0.16, 1, 0.3, 1);
        }
        /* Old view sits frozen behind — new view reveals on top */
        ::view-transition-old(root) {
            animation: none;
            z-index: -1;
        }
        /* New theme expands as a circle from the toggle button center */
        ::view-transition-new(root) {
            animation: theme-circle-reveal 1s cubic-bezier(0.16, 1, 0.3, 1) both;
        }
        @keyframes theme-circle-reveal {
            from { clip-path: circle(0% at ${cx}px ${cy}px); }
            to   { clip-path: circle(150% at ${cx}px ${cy}px); }
        }
        /* Honour reduced-motion: theme still switches, animation skips */
        @media (prefers-reduced-motion: reduce) {
            ::view-transition-group(root),
            ::view-transition-new(root) {
                animation: none;
            }
        }
    `
}

export function useTheme() {
    const [theme, setTheme] = useState<Theme>('dark')

    useEffect(() => {
        // Read the value already set by the synchronous head script
        const initial = document.documentElement.getAttribute('data-theme') as Theme
        if (initial === 'dark' || initial === 'light') {
            setTheme(initial)
        }
    }, [])

    /**
     * cx, cy — viewport coordinates of the toggle button center.
     * When provided, fires a View Transition circle-reveal from that point.
     * Falls back to instant switch on unsupported browsers.
     */
    const toggleTheme = useCallback((cx?: number, cy?: number) => {
        const next: Theme = theme === 'dark' ? 'light' : 'dark'

        const applyTheme = () => {
            document.documentElement.setAttribute('data-theme', next)
            localStorage.setItem('theme', next)
            setTheme(next)
        }

        const supportsVT =
            typeof document !== 'undefined' &&
            'startViewTransition' in document

        if (supportsVT && cx !== undefined && cy !== undefined) {
            injectTransitionCSS(cx, cy)
                ; (document as Document & {
                    startViewTransition(fn: () => void): void
                }).startViewTransition(applyTheme)
        } else {
            applyTheme()
        }
    }, [theme])

    return { theme, toggleTheme }
}
