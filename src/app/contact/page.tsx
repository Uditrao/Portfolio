import type { Metadata } from 'next'
import ContactPage from '@/components/sections/ContactPage'

export const metadata: Metadata = {
    title: 'Contact — Udit Yadav',
    description: 'Let\'s build something together.',
}

export default function Contact() {
    return <ContactPage />
}
