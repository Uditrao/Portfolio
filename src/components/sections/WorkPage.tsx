'use client'

import { useState, useRef } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import { ArrowUpRight, GithubLogo } from '@phosphor-icons/react'
import { projects } from '@/data/projects'
import ProjectCarousel from '@/components/ui/ProjectCarousel'
import { EASE_OUT_EXPO, DURATION_BASE, fadeUpContainerVariant, fadeUpVariant } from '@/lib/animations'
import styles from './WorkPage.module.css'

export default function WorkPage() {
    const headerRef = useRef(null)
    const headerInView = useInView(headerRef, { once: true })

    const filtered = projects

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
                        <h1 className={styles.pageTitle}>Work</h1>
                        <p className={styles.pageSub}>
                            Projects I've built, shipped, and broken at 2am.
                        </p>
                    </motion.div>


                </div>
            </div>

            {/* Projects */}
            <div className="container">
                <motion.div className={styles.cards} layout>
                    <AnimatePresence mode="popLayout">
                        {filtered.map((project, i) => (
                            <WorkCard key={project.id} project={project} index={i} />
                        ))}
                    </AnimatePresence>
                </motion.div>
            </div>
        </div>
    )
}

function WorkCard({ project, index }: { project: typeof projects[0]; index: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-60px' })

    return (
        <motion.article
            ref={ref}
            layout
            initial={{ opacity: 0, scale: 0.97 }}
            animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.97 }}
            exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO, delay: index * 0.05 }}
            className={styles.card}
        >
            {/* Carousel */}
            <div className={styles.thumbnail}>
                <ProjectCarousel images={project.images} title={project.title} />
            </div>

            {/* Content */}
            <div className={styles.content}>
                <div className={styles.titleRow}>
                    <h2 className={styles.title}>{project.title}</h2>
                    <div className={styles.cardLinks}>
                        <a href={project.liveUrl} target="_blank" rel="noopener noreferrer"
                            className={styles.cardLink} data-cursor="hover">
                            {project.ctaLabel || 'Live'} <ArrowUpRight size={12} />
                        </a>
                        <a href={project.githubUrl} target="_blank" rel="noopener noreferrer"
                            className={styles.cardLink} data-cursor="hover">
                            <GithubLogo size={12} weight="fill" /> GH
                        </a>
                    </div>
                </div>
                <span className={styles.year}>{project.year}</span>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
            </div>
        </motion.article>
    )
}
