'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { stackItems } from '@/data/projects'
import { fadeUpContainerVariant, fadeUpVariant, STAGGER_TAGS } from '@/lib/animations'
import styles from './TechStack.module.css'

export default function TechStack() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-100px' })

    const marqueeItems = [...stackItems, ...stackItems]

    return (
        <section id="stack" className={styles.section} ref={ref} aria-labelledby="stack-heading">
            <div className={`container ${styles.inner}`}>
                {/* Section number */}
                <span className={styles.sectionNum} aria-hidden="true">02</span>

                <div className={styles.body}>
                    <motion.h2
                        id="stack-heading"
                        className={styles.heading}
                        initial={{ opacity: 0, y: 24 }}
                        animate={isInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Tools I reach for
                    </motion.h2>

                    <motion.div
                        className={styles.tags}
                        variants={fadeUpContainerVariant(STAGGER_TAGS)}
                        initial="hidden"
                        animate={isInView ? 'visible' : 'hidden'}
                    >
                        {stackItems.map((item) => (
                            <motion.span
                                key={item}
                                variants={fadeUpVariant}
                                className={styles.tag}
                            >
                                {item}
                            </motion.span>
                        ))}
                    </motion.div>
                </div>
            </div>

            {/* Infinite marquee */}
            <div className={styles.marqueeWrapper} aria-hidden="true">
                <div className={styles.marqueeTrack}>
                    {marqueeItems.map((item, i) => (
                        <span key={i} className={styles.marqueeItem}>
                            {item} <span className={styles.dot}>·</span>
                        </span>
                    ))}
                </div>
            </div>
        </section>
    )
}
