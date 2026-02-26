'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight, ArrowDown } from '@phosphor-icons/react'
import { fadeUpContainerVariant, fadeUpVariant, EASE_OUT_EXPO } from '@/lib/animations'
import styles from './Hero.module.css'

const headline = ['Building interfaces that', 'think as fast as they look.']

export default function Hero() {
    const [scrolled, setScrolled] = useState(false)
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true })

    useEffect(() => {
        const onScroll = () => { if (window.scrollY > 40) setScrolled(true) }
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    return (
        <section id="hero" className={styles.hero} ref={ref} aria-labelledby="hero-heading">
            {/* Rotating decorative ◈ */}
            <div className={styles.decorMark} aria-hidden="true">◈</div>

            <div className={`container ${styles.content}`}>
                {/* Section number */}
                <motion.span
                    className={styles.sectionNum}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    aria-hidden="true"
                >
                    01
                </motion.span>

                {/* Headline with word-by-word stagger */}
                <h1 id="hero-heading" className={styles.headline}>
                    {headline.map((line, li) => (
                        <span key={li} className={styles.headlineLine}>
                            {line.split(' ').map((word, wi) => (
                                <motion.span
                                    key={wi}
                                    className={`${styles.word} ${(word === 'as' || word === 'Building') ? styles.accentWord : ''}`}
                                    initial={{ opacity: 0, y: 32 }}
                                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                                    transition={{
                                        duration: 0.7,
                                        ease: EASE_OUT_EXPO,
                                        delay: 0.1 + (li * headline[0].split(' ').length + wi) * 0.04,
                                    }}
                                >
                                    {word}{' '}
                                </motion.span>
                            ))}
                        </span>
                    ))}
                </h1>

                {/* Sub-descriptor */}
                <motion.p
                    className={styles.sub}
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.55, duration: 0.6, ease: EASE_OUT_EXPO }}
                >
                    Frontend Developer · Open to roles · Based in India
                </motion.p>

                {/* CTAs */}
                <motion.div
                    className={styles.ctas}
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.7, duration: 0.6, ease: EASE_OUT_EXPO }}
                >
                    <Link href="/work" className={styles.ctaPrimary} data-cursor="hover">
                        View My Work
                        <ArrowRight size={16} weight="bold" />
                    </Link>
                    <Link href="/contact" className={styles.ctaGhost} data-cursor="hover">
                        Get in Touch
                    </Link>
                </motion.div>

                {/* Scroll indicator */}
                {!scrolled && (
                    <motion.div
                        className={styles.scrollIndicator}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2, duration: 0.6 }}
                        aria-hidden="true"
                    >
                        <ArrowDown size={14} className={styles.scrollArrow} />
                        <span>Scroll</span>
                    </motion.div>
                )}
            </div>
        </section>
    )
}
