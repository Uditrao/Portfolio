import Link from 'next/link'
import { GithubLogo } from '@phosphor-icons/react/dist/ssr'
import styles from './Footer.module.css'

export default function Footer() {
    const year = new Date().getFullYear()
    return (
        <footer className={styles.footer} aria-label="Site footer">
            <div className={styles.inner}>
                <div className={styles.left}>
                    <Link href="/" className={styles.logo}>
                        <span className={styles.mark}>◈</span>
                        <span>UY</span>
                    </Link>
                    <p className={styles.copy}>
                        © {year} Udit Yadav. Built with Next.js.
                    </p>
                </div>

                <nav className={styles.links} aria-label="Footer navigation">
                    <Link href="/work">Work</Link>
                    <Link href="/about">About</Link>
                    <Link href="/contact">Contact</Link>
                    <a href="https://github.com/Uditrao" target="_blank" rel="noopener noreferrer">
                        <GithubLogo size={16} weight="fill" />
                        GitHub
                    </a>
                </nav>
            </div>
        </footer>
    )
}
