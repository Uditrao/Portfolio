import type { Metadata } from 'next'
import WorkPage from '@/components/sections/WorkPage'

export const metadata: Metadata = {
    title: 'Work — Udit Yadav',
    description: 'Projects built, shipped, and learned from.',
}

export default function Work() {
    return <WorkPage />
}
