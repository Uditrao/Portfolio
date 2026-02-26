'use client'

import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Check, Copy, GithubLogo, LinkedinLogo, TwitterLogo, ArrowRight, EnvelopeSimple } from '@phosphor-icons/react'
import { EASE_OUT_EXPO, DURATION_BASE } from '@/lib/animations'
import styles from './ContactPage.module.css'

export default function ContactPage() {
    const [copied, setCopied] = useState(false)
    const [submitted, setSubmitted] = useState(false)
    const [isSending, setIsSending] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [form, setForm] = useState({ name: '', email: '', phone: '', reason: '', message: '' })
    const headerRef = useRef(null)
    const formRef = useRef(null)
    const headerInView = useInView(headerRef, { once: true })
    const formInView = useInView(formRef, { once: true, margin: '-60px' })

    const copyEmail = async () => {
        await navigator.clipboard.writeText('yadavudit2005@gmail.com')
        setCopied(true)
        setTimeout(() => setCopied(false), 2500)
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSending(true)
        setError(null)

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(form),
            })

            const data = await response.json()

            if (!response.ok) {
                throw new Error(data.error || 'Failed to send message')
            }

            setSubmitted(true)
        } catch (err: any) {
            setError(err.message || 'Something went wrong. Please try again.')
        } finally {
            setIsSending(false)
        }
    }

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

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
                        <span className={styles.sectionNum} aria-hidden="true">04</span>
                        <h1 className={styles.pageTitle}>Let's build something</h1>
                        <p className={styles.pageSub}>
                            The best projects start with one question.<br />
                            <em>What's yours?</em>
                        </p>
                    </motion.div>
                </div>
            </div>

            <div className="container">
                <div className={styles.layout} ref={formRef}>
                    {/* Form */}
                    <motion.div
                        className={styles.formCol}
                        initial={{ opacity: 0, y: 30 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                    >
                        <AnimatePresence mode="wait">
                            {submitted ? (
                                <motion.div
                                    key="success"
                                    className={styles.success}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
                                >
                                    <span className={styles.successMark}>◈</span>
                                    <p className={styles.successMsg}>
                                        Message received.<br />I'll be in touch.
                                    </p>
                                </motion.div>
                            ) : (
                                <motion.form
                                    key="form"
                                    className={styles.form}
                                    onSubmit={handleSubmit}
                                    initial={{ opacity: 1 }}
                                    exit={{ opacity: 0, y: -16 }}
                                    transition={{ duration: 0.3 }}
                                    noValidate
                                >
                                    {/* Name */}
                                    <div className={styles.field}>
                                        <input
                                            type="text"
                                            id="name"
                                            name="name"
                                            placeholder=" "
                                            value={form.name}
                                            onChange={handleChange}
                                            className={styles.input}
                                            required
                                            autoComplete="name"
                                        />
                                        <label htmlFor="name" className={styles.label}>Name</label>
                                    </div>

                                    {/* Email */}
                                    <div className={styles.field}>
                                        <input
                                            type="email"
                                            id="email"
                                            name="email"
                                            placeholder=" "
                                            value={form.email}
                                            onChange={handleChange}
                                            className={styles.input}
                                            required
                                            autoComplete="email"
                                        />
                                        <label htmlFor="email" className={styles.label}>Email</label>
                                    </div>

                                    {/* Phone and Reason */}
                                    <div className={styles.row}>
                                        <div className={styles.field}>
                                            <input
                                                type="tel"
                                                id="phone"
                                                name="phone"
                                                placeholder=" "
                                                value={form.phone}
                                                onChange={handleChange}
                                                className={styles.input}
                                                autoComplete="tel"
                                            />
                                            <label htmlFor="phone" className={styles.label}>Phone Number</label>
                                        </div>

                                        <div className={styles.field}>
                                            <input
                                                type="text"
                                                id="reason"
                                                name="reason"
                                                placeholder=" "
                                                value={form.reason}
                                                onChange={handleChange}
                                                className={styles.input}
                                                required
                                            />
                                            <label htmlFor="reason" className={styles.label}>Reason for Contact</label>
                                        </div>
                                    </div>

                                    {/* Message */}
                                    <div className={`${styles.field} ${styles.fieldTextarea}`}>
                                        <textarea
                                            id="message"
                                            name="message"
                                            placeholder=" "
                                            value={form.message}
                                            onChange={handleChange}
                                            className={`${styles.input} ${styles.textarea}`}
                                            required
                                            rows={5}
                                        />
                                        <label htmlFor="message" className={styles.label}>Message</label>
                                    </div>

                                    {error && (
                                        <div className={styles.errorMessage}>
                                            {error}
                                        </div>
                                    )}

                                    <div className={styles.btnGroup}>
                                        <button
                                            type="submit"
                                            className={styles.submitBtn}
                                            data-cursor="hover"
                                            disabled={isSending}
                                        >
                                            {isSending ? 'Sending...' : 'Send Message'}
                                            {!isSending && <ArrowRight size={16} weight="bold" />}
                                        </button>

                                        <a
                                            href="mailto:yadavudit2005@gmail.com"
                                            className={styles.secondaryBtn}
                                            data-cursor="hover"
                                            aria-label="Email Udit Yadav directly"
                                        >
                                            <EnvelopeSimple size={18} weight="bold" />
                                            Email Me
                                        </a>
                                    </div>
                                </motion.form>
                            )}
                        </AnimatePresence>
                    </motion.div>

                    {/* Right sidebar */}
                    <motion.div
                        className={styles.sidebar}
                        initial={{ opacity: 0, y: 30 }}
                        animate={formInView ? { opacity: 1, y: 0 } : {}}
                        transition={{ delay: 0.2, duration: DURATION_BASE, ease: EASE_OUT_EXPO }}
                    >
                        {/* Direct email */}
                        <div className={styles.sideBlock}>
                            <h2 className={styles.sideTitle}>Direct</h2>
                            <div className={styles.emailRow}>
                                <a href="mailto:yadavudit2005@gmail.com" className={styles.email}>
                                    yadavudit2005@gmail.com
                                </a>
                                <button
                                    onClick={copyEmail}
                                    className={`${styles.copyBtn} ${copied ? styles.copied : ''}`}
                                    aria-label="Copy email address"
                                    data-cursor="hover"
                                >
                                    <AnimatePresence mode="wait">
                                        {copied ? (
                                            <motion.span
                                                key="check"
                                                initial={{ opacity: 0, scale: 0.7 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.7 }}
                                                className={styles.copyIcon}
                                            >
                                                <Check size={13} weight="bold" />
                                                Copied
                                            </motion.span>
                                        ) : (
                                            <motion.span
                                                key="copy"
                                                initial={{ opacity: 0, scale: 0.7 }}
                                                animate={{ opacity: 1, scale: 1 }}
                                                exit={{ opacity: 0, scale: 0.7 }}
                                                className={styles.copyIcon}
                                            >
                                                <Copy size={13} />
                                                Copy
                                            </motion.span>
                                        )}
                                    </AnimatePresence>
                                </button>
                            </div>
                        </div>

                        {/* Elsewhere */}
                        <div className={styles.sideBlock}>
                            <h2 className={styles.sideTitle}>Elsewhere</h2>
                            <div className={styles.socialLinks}>
                                <a href="https://github.com/Uditrao" target="_blank" rel="noopener noreferrer" data-cursor="hover">
                                    <GithubLogo size={16} weight="fill" />
                                    GitHub
                                </a>
                                <a href="https://linkedin.com/in/udit-yadav-6bb2bb366/" target="_blank" rel="noopener noreferrer" data-cursor="hover">
                                    <LinkedinLogo size={16} weight="fill" />
                                    LinkedIn
                                </a>
                                <a href="https://x.com/UditYadav_05" target="_blank" rel="noopener noreferrer" data-cursor="hover">
                                    <TwitterLogo size={16} weight="fill" />
                                    Twitter
                                </a>
                            </div>
                        </div>

                        {/* Response time */}
                        <p className={styles.responseTime}>
                            Response time: ~24 hrs
                        </p>
                    </motion.div>
                </div>
            </div>
        </div>
    )
}
