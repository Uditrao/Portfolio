'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowRight } from '@phosphor-icons/react'
import { EASE_OUT_EXPO } from '@/lib/animations'
import styles from './CTAConnector.module.css'

export default function CTAConnector() {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-80px' })

    return (
        <section id="cta" className={styles.section} ref={ref} aria-labelledby="cta-heading">
            <div className={styles.inner}>
                <motion.p
                    className={styles.eyebrow}
                    initial={{ opacity: 0 }}
                    animate={isInView ? { opacity: 1 } : {}}
                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                    aria-hidden="true"
                >
                    04
                </motion.p>
                <motion.h2
                    id="cta-heading"
                    className={styles.heading}
                    initial={{ opacity: 0, y: 24 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.1, duration: 0.7, ease: EASE_OUT_EXPO }}
                >
                    Have something to build?
                    <br />
                    <span className={styles.accent}>Let's talk about it.</span>
                </motion.h2>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.3, duration: 0.6, ease: EASE_OUT_EXPO }}
                >
                    <Link href="/contact" className={styles.cta} data-cursor="hover">
                        Start a conversation
                        <ArrowRight size={18} weight="bold" />
                    </Link>
                </motion.div>
            </div>
        </section>
    )
}
