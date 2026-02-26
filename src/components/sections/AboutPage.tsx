'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { EASE_OUT_EXPO, DURATION_BASE, STAGGER_TIMELINE } from '@/lib/animations'
import styles from './AboutPage.module.css'

const timeline = [
    {
        role: 'Frontend Developer',
        company: 'Freelance & Open Source',
        period: '2024 – Present',
        description: 'Building production-ready UIs for startups and contributing to open source projects focused on performance and accessibility.',
    },
    {
        role: 'Full Stack Engineer',
        company: 'Personal Projects',
        period: '2023 – 2024',
        description: 'Designed and shipped multiple end-to-end products — from a language learning platform to a modular e-commerce engine.',
    },
    {
        role: 'B.Tech. Computer Science',
        company: 'University',
        period: '2022 – 2026',
        description: 'Studied algorithms, distributed systems, and software engineering fundamentals. Built side projects throughout to apply theory to practice.',
    },
]

const values = [
    'I believe good interfaces make people feel competent, not clever.',
    'Complexity is a tax on users — the best design hides the hardest engineering.',
    'Code is written once and read a hundred times. Readability is a feature.',
]

export default function AboutPage() {
    const headerRef = useRef(null)
    const bioRef = useRef(null)
    const timelineRef = useRef(null)
    const headerInView = useInView(headerRef, { once: true })
    const bioInView = useInView(bioRef, { once: true, margin: '-60px' })
    const timelineInView = useInView(timelineRef, { once: true, margin: '-60px' })

    return (
        <div className={styles.page}>
            {/* Page header */}
            <div className={styles.pageHeader} ref={headerRef}>
                <div className="container">
                    <motion.div
                        initial={{ opacity: 0, y: 24 }}
                        animate={headerInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                    >
                        <h1 className={styles.pageTitle}>About</h1>
                        <p className={styles.pageSub}>The human behind the commits.</p>
                    </motion.div>
                </div>
            </div>

            {/* Main content */}
            <div className="container">
                <div className={styles.layout} ref={bioRef}>
                    {/* Left column */}
                    <motion.div
                        className={styles.left}
                        initial={{ opacity: 0, y: 30 }}
                        animate={bioInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO, delay: 0.1 }}
                    >
                        <div className={styles.bio}>
                            <p>
                                Hi, I'm <strong>Udit Yadav</strong>. I'm a frontend developer based in India,
                                currently studying Computer Science and building things that live at the
                                intersection of good design and strong engineering.
                            </p>
                            <p>
                                I got into frontend development because I was frustrated by software that was
                                technically correct but felt clumsy. I wanted to build things that felt right —
                                not just visually, but in the way they responded to users' intent.
                            </p>
                            <p>
                                Today, I work across the full UI stack: from design systems and component
                                architecture to performance optimization and accessibility. The goal is always
                                the same — reduce friction, increase trust.
                            </p>
                        </div>

                        {/* Values */}
                        <div className={styles.values}>
                            <h2 className={styles.subsectionTitle}>What I care about</h2>
                            <ul className={styles.valueList}>
                                {values.map((v, i) => (
                                    <motion.li
                                        key={i}
                                        className={styles.valueItem}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={bioInView ? { opacity: 1, x: 0 } : {}}
                                        transition={{ delay: 0.3 + i * 0.1, duration: 0.5, ease: EASE_OUT_EXPO }}
                                    >
                                        <span className={styles.mark} aria-hidden="true">◈</span>
                                        {v}
                                    </motion.li>
                                ))}
                            </ul>
                        </div>

                        {/* Beyond Code */}
                        <div className={styles.beyond}>
                            <h2 className={styles.subsectionTitle}>Beyond code</h2>
                            <p>
                                When I'm not at the keyboard, I'm usually reading about design history or
                                obsessing over why some products feel inevitable in hindsight.
                                I believe the best engineers are also curious about everything else.
                            </p>
                        </div>
                    </motion.div>

                    {/* Right column */}
                    <motion.div
                        className={styles.right}
                        initial={{ opacity: 0, y: 30 }}
                        animate={bioInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO, delay: 0.25 }}
                    >
                        {/* Photo placeholder */}
                        <div className={styles.photoWrapper}>
                            <div className={styles.photo}>
                                <span className={styles.photoMark}>◈</span>
                                <span className={styles.photoLabel}>Udit Yadav</span>
                            </div>
                        </div>

                        {/* Currently block */}
                        <div className={styles.currently}>
                            <h3 className={styles.currentlyTitle}>Currently</h3>
                            <dl className={styles.currentlyList}>
                                <div className={styles.currentlyItem}>
                                    <dt>Reading</dt>
                                    <dd>The Design of Everyday Things</dd>
                                </div>
                                <div className={styles.currentlyItem}>
                                    <dt>Building</dt>
                                    <dd>This portfolio + language app</dd>
                                </div>
                                <div className={styles.currentlyItem}>
                                    <dt>Listening</dt>
                                    <dd>Bicep, Four Tet</dd>
                                </div>
                            </dl>
                        </div>
                    </motion.div>
                </div>

                {/* Experience timeline */}
                <div className={styles.timelineSection} ref={timelineRef}>
                    <motion.h2
                        className={styles.timelineHeading}
                        initial={{ opacity: 0, y: 24 }}
                        animate={timelineInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                    >
                        Experience
                    </motion.h2>
                    <div className={styles.timeline}>
                        {timeline.map((item, i) => (
                            <motion.div
                                key={i}
                                className={styles.timelineItem}
                                initial={{ opacity: 0, x: -24 }}
                                animate={timelineInView ? { opacity: 1, x: 0 } : {}}
                                transition={{ delay: i * STAGGER_TIMELINE, duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                            >
                                <span className={styles.timelineMark} aria-hidden="true">◈</span>
                                <div className={styles.timelineContent}>
                                    <div className={styles.timelineHeader}>
                                        <h3 className={styles.timelineRole}>{item.role}</h3>
                                        <span className={styles.timelinePeriod}>{item.period}</span>
                                    </div>
                                    <span className={styles.timelineCompany}>{item.company}</span>
                                    <p className={styles.timelineDesc}>{item.description}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
