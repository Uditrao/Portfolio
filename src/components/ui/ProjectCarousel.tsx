'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CaretLeft, CaretRight } from '@phosphor-icons/react'
import styles from './ProjectCarousel.module.css'

interface ProjectCarouselProps {
    images: string[]
    title: string
    interval?: number
}

export default function ProjectCarousel({ images, title, interval = 4000 }: ProjectCarouselProps) {
    const [currentIndex, setCurrentIndex] = useState(0)
    const [direction, setDirection] = useState(0) // 1 for right, -1 for left

    const nextSlide = useCallback(() => {
        setDirection(1)
        setCurrentIndex((prev) => (prev + 1) % images.length)
    }, [images.length])

    const prevSlide = useCallback(() => {
        setDirection(-1)
        setCurrentIndex((prev) => (prev - 1 + images.length) % images.length)
    }, [images.length])

    useEffect(() => {
        const timer = setInterval(nextSlide, interval)
        return () => clearInterval(timer)
    }, [nextSlide, interval])

    const variants = {
        enter: (direction: number) => ({
            x: direction > 0 ? '100%' : '-100%',
            opacity: 0,
        }),
        center: {
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            x: direction < 0 ? '100%' : '-100%',
            opacity: 0,
        }),
    }

    return (
        <div className={styles.carousel}>
            <div className={styles.slidesContainer}>
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={variants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: 'spring', stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                        }}
                        className={styles.slide}
                    >
                        <img
                            src={images[currentIndex]}
                            alt={`${title} - slide ${currentIndex + 1}`}
                            className={styles.image}
                        />
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Controls */}
            <div className={styles.controls}>
                <button
                    onClick={(e) => { e.preventDefault(); prevSlide(); }}
                    className={styles.controlBtn}
                    aria-label="Previous image"
                >
                    <CaretLeft size={20} weight="bold" />
                </button>
                <button
                    onClick={(e) => { e.preventDefault(); nextSlide(); }}
                    className={styles.controlBtn}
                    aria-label="Next image"
                >
                    <CaretRight size={20} weight="bold" />
                </button>
            </div>

            {/* Indicators */}
            <div className={styles.indicators}>
                {images.map((_, index) => (
                    <div
                        key={index}
                        className={`${styles.indicator} ${index === currentIndex ? styles.indicatorActive : ''}`}
                    />
                ))}
            </div>
        </div>
    )
}
