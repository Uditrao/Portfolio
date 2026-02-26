'use client'

import { useRef } from 'react'
import { useTheme } from '@/hooks/useTheme'
import styles from './ThemeToggle.module.css'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()
    const isLight = theme === 'light'
    const btnRef = useRef<HTMLButtonElement>(null)

    const handleClick = () => {
        if (btnRef.current) {
            // Get the center of the button in viewport coords —
            // this becomes the exact origin of the circle reveal
            const rect = btnRef.current.getBoundingClientRect()
            const cx = Math.round(rect.left + rect.width / 2)
            const cy = Math.round(rect.top + rect.height / 2)
            toggleTheme(cx, cy)
        } else {
            toggleTheme()
        }
    }

    return (
        <button
            ref={btnRef}
            className={styles.toggle}
            onClick={handleClick}
            aria-label={`Switch to ${isLight ? 'dark' : 'light'} mode`}
            aria-pressed={isLight}
            data-theme-toggle
        >
            <span className={styles.indicator} aria-hidden="true">
                {isLight ? '●' : '○'}
            </span>
            <span className={styles.label}>
                {isLight ? 'Dark' : 'Light'}
            </span>
        </button>
    )
}
