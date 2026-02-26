'use client'

import { useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { X, GithubLogo, ArrowUpRight } from '@phosphor-icons/react'
import styles from './MobileMenu.module.css'

const navLinks = [
    { href: '/', label: 'Home', index: '01' },
    { href: '/work', label: 'Work', index: '02' },
    { href: '/about', label: 'About', index: '03' },
    { href: '/contact', label: 'Contact', index: '04' },
]

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: { staggerChildren: 0.06, delayChildren: 0.1 },
    },
    exit: { opacity: 0, transition: { duration: 0.2 } },
}

const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.5, ease: 'easeOut' as const },
    },
    exit: { opacity: 0, y: -20, transition: { duration: 0.2 } },
}

export default function MobileMenu({
    isOpen,
    onClose,
}: {
    isOpen: boolean
    onClose: () => void
}) {
    useEffect(() => {
        const onKey = (e: KeyboardEvent) => {
            if (e.key === 'Escape') onClose()
        }
        document.addEventListener('keydown', onKey)
        return () => document.removeEventListener('keydown', onKey)
    }, [onClose])

    useEffect(() => {
        document.body.style.overflow = isOpen ? 'hidden' : ''
        return () => { document.body.style.overflow = '' }
    }, [isOpen])

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className={styles.overlay}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    role="dialog"
                    aria-modal="true"
                    aria-label="Navigation menu"
                >
                    <button className={styles.close} onClick={onClose} aria-label="Close menu">
                        <X size={24} />
                    </button>

                    <motion.nav
                        variants={containerVariants}
                        initial="hidden"
                        animate="visible"
                        exit="exit"
                        className={styles.links}
                    >
                        {navLinks.map(({ href, label, index }) => (
                            <motion.div key={href} variants={itemVariants}>
                                <Link href={href} className={styles.link} onClick={onClose}>
                                    <span className={styles.label}>{label}</span>
                                    <span className={styles.index}>{index}</span>
                                </Link>
                            </motion.div>
                        ))}
                    </motion.nav>

                    <motion.div
                        className={styles.bottom}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.4 }}
                    >
                        <span className={styles.statusDot} aria-hidden="true" />
                        <span className={styles.statusText}>Available for work</span>
                        <div className={styles.bottomLinks}>
                            <a href="https://github.com/udityamerit" target="_blank" rel="noopener noreferrer">
                                <GithubLogo size={18} weight="fill" />
                            </a>
                            <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className={styles.resumeSmall}>
                                Resume <ArrowUpRight size={12} />
                            </a>
                        </div>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    )
}
