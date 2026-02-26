import type { Metadata } from 'next'
import AboutPage from '@/components/sections/AboutPage'

export const metadata: Metadata = {
    title: 'About — Udit Yadav',
    description: 'The human behind the commits.',
}

export default function About() {
    return <AboutPage />
}
