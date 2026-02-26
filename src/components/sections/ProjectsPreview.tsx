'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { motion, useInView } from 'framer-motion'
import { ArrowUpRight } from '@phosphor-icons/react'
import { projects } from '@/data/projects'
import ProjectCarousel from '@/components/ui/ProjectCarousel'
import { EASE_OUT_EXPO, DURATION_BASE } from '@/lib/animations'
import styles from './ProjectsPreview.module.css'

const previewProjects = projects.slice(0, 3)

export default function ProjectsPreview() {
    const titleRef = useRef(null)
    const titleInView = useInView(titleRef, { once: true, margin: '-80px' })

    return (
        <section id="projects" className={styles.section} aria-labelledby="projects-heading">
            <div className="container">
                <div className={styles.header} ref={titleRef}>
                    <div className={styles.headerLeft}>
                        <span className={styles.sectionNum} aria-hidden="true">03</span>
                        <motion.h2
                            id="projects-heading"
                            className={styles.heading}
                            initial={{ opacity: 0, y: 24 }}
                            animate={titleInView ? { opacity: 1, y: 0 } : {}}
                            transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                        >
                            Selected Projects
                        </motion.h2>
                    </div>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={titleInView ? { opacity: 1 } : {}}
                        transition={{ delay: 0.3, duration: 0.4 }}
                    >
                        <Link href="/work" className={styles.allWork} data-cursor="hover">
                            All Work →
                        </Link>
                    </motion.div>
                </div>

                <div className={styles.cards}>
                    {previewProjects.map((project, i) => (
                        <ProjectCard key={project.id} project={project} index={i} />
                    ))}
                </div>
            </div>
        </section>
    )
}

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: '-60px' })
    const isRight = index % 2 === 1

    return (
        <motion.article
            ref={ref}
            className={`${styles.card} ${isRight ? styles.cardRight : styles.cardLeft}`}
            initial={{ opacity: 0, x: isRight ? 40 : -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO, delay: 0.1 }}
        >
            {/* Carousel */}
            <div className={styles.thumbnail}>
                <ProjectCarousel images={project.images} title={project.title} />
                <div className={styles.overlay}>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.viewBtn}>
                        {project.ctaLabel || 'View Project'} <ArrowUpRight size={14} />
                    </a>
                </div>
            </div>

            {/* Content */}
            <div className={styles.info}>
                <div className={styles.titleRow}>
                    <h3 className={styles.title}>{project.title}</h3>
                    <span className={styles.year}>{project.year}</span>
                </div>
                <p className={styles.description}>{project.description}</p>
                <div className={styles.tags}>
                    {project.tags.map((tag) => (
                        <span key={tag} className={styles.tag}>{tag}</span>
                    ))}
                </div>
                <div className={styles.links}>
                    <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        {project.ctaLabel || 'Live'} <ArrowUpRight size={12} />
                    </a>
                    <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
                        GitHub <ArrowUpRight size={12} />
                    </a>
                </div>
            </div>
        </motion.article>
    )
}
