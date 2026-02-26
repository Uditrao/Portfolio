'use client'

import { useEffect, useState, useRef } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { GithubLogo, ArrowUpRight } from '@phosphor-icons/react'
import MobileMenu from './MobileMenu'
import ThemeToggle from './ThemeToggle'
import styles from './NavBar.module.css'

const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/work', label: 'Work' },
    { href: '/about', label: 'About' },
    { href: '/contact', label: 'Contact' },
]

export default function NavBar() {
    const [scrolled, setScrolled] = useState(false)
    const [mobileOpen, setMobileOpen] = useState(false)
    const [activeSection, setActiveSection] = useState('home')
    const pathname = usePathname()

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 80)
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    // Observe sections for active nav state (home page only)
    useEffect(() => {
        if (pathname !== '/') return
        const sections = ['hero', 'stack', 'projects', 'cta']
        const observers: IntersectionObserver[] = []

        sections.forEach(id => {
            const el = document.getElementById(id)
            if (!el) return
            const obs = new IntersectionObserver(
                ([entry]) => { if (entry.isIntersecting) setActiveSection(id) },
                { threshold: 0.4 }
            )
            obs.observe(el)
            observers.push(obs)
        })

        return () => observers.forEach(o => o.disconnect())
    }, [pathname])

    const isActive = (href: string) => {
        if (href === '/') return pathname === '/'
        return pathname.startsWith(href)
    }

    return (
        <>
            <nav
                className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}
                aria-label="Main navigation"
            >
                <div className={styles.inner}>
                    {/* Left: Logo + Status */}
                    <div className={styles.left}>
                        <Link href="/" className={styles.logo} aria-label="Home">
                            <span className={styles.logoMark}>◈</span>
                            <span className={styles.logoText}>UY</span>
                        </Link>
                        <span className={styles.status} aria-label="Currently available for work">
                            <span className={styles.statusDot} aria-hidden="true" />
                            Available for work
                        </span>
                    </div>

                    {/* Center: Nav Links (desktop) */}
                    <ul className={styles.links} role="list">
                        {navLinks.map(({ href, label }) => (
                            <li key={href}>
                                <Link
                                    href={href}
                                    className={`${styles.link} ${isActive(href) ? styles.linkActive : ''}`}
                                >
                                    {isActive(href) && (
                                        <span className={styles.activeDot} aria-hidden="true">◈</span>
                                    )}
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>

                    {/* Right: GitHub + Theme Toggle + Resume */}
                    <div className={styles.right}>
                        <a
                            href="https://github.com/Uditrao"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.githubLink}
                            aria-label="GitHub profile"
                            data-cursor="hover"
                        >
                            <GithubLogo size={20} weight="fill" />
                        </a>
                        <ThemeToggle />
                        <a
                            href="/Udit_Yadav_Resume.pdf"
                            target="_blank"
                            rel="noopener noreferrer"
                            className={styles.resumeBtn}
                            data-cursor="hover"
                        >
                            Resume
                            <ArrowUpRight size={14} weight="bold" />
                        </a>
                    </div>

                    {/* Mobile: Hamburger */}
                    <button
                        className={styles.hamburger}
                        onClick={() => setMobileOpen(true)}
                        aria-label="Open menu"
                        aria-expanded={mobileOpen}
                    >
                        <span />
                        <span />
                        <span />
                    </button>
                </div>
            </nav>

            <MobileMenu isOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
        </>
    )
}
