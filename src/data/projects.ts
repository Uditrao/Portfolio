export type Project = {
    id: string
    title: string
    year: string
    description: string
    thumbnail: string
    images: string[]
    tags: string[]
    liveUrl: string
    ctaLabel?: string
    githubUrl: string
}

export const projects: Project[] = [
    {
        id: 'langlearn',
        title: 'BOLI — AI Language Tutor',
        year: '2026',
        description:
            'Users often struggle to learn Indian regional languages because most tools ignore real-life context and cultural nuance. I built BOLI, an AI-powered language tutor that combines live chat practice, adaptive quizzes, flashcards, and an immersive Shadow Mode. The platform also includes a Godot-based environment where users learn language through everyday scenarios, making learning more natural, fear-free, and engaging.',
        thumbnail: '/thumbnails/main.png',
        images: [
            '/thumbnails/main.png',
            '/thumbnails/l1.jpeg',
            '/thumbnails/l2.jpeg',
            '/thumbnails/l3.jpeg',
            '/thumbnails/l4.jpeg',
            '/thumbnails/l5.jpeg',
        ],
        ctaLabel: 'Demo Video',
        tags: ['Next.js', 'TypeScript', 'JavaScript','Godot', 'Framer Motion','NVIDIA NIM(API)',''],
        liveUrl: 'https://drive.google.com/file/d/1rW0oM8vBRWva2VxCtFtuwC9qSahCQzAi/view?usp=drive_link',
        githubUrl: 'https://github.com/Uditrao/HackJKLU',
    },
    {
        id: 'LostFound',
        title: 'ReFound - Lost and Found System',
        year: '2025',
        description:
            'Item recovery is often plagued by fraudulent claims and fragmented communication. I engineered a secure full-stack platform featuring OTP-based authentication, Cloudinary image integration, and an admin-mediated claim system — centralizing the reporting process and ensuring 100% verified handovers through a robust oversight pipeline.',
        thumbnail: '/thumbnails/RF1.png',
        images: [
            '/thumbnails/RF1.png',
            '/thumbnails/RF2.png',
            '/thumbnails/RF3.png',
            '/thumbnails/RF4.png',
            '/thumbnails/RF5.png',
        ],
        tags: ['HTML5', 'CSS3', 'JavaScript', 'Python(Flask)','MongoDB (NoSQL)','Cloudinary','Flask-Mail (SMTP Integration) '],
        liveUrl: 'https://lost-found-red-ten.vercel.app/',
        githubUrl: 'https://github.com/Uditrao/Lost_Found',
    },
    {
        id: 'PropertyLaw',
        title: 'नियय संपत्ति - Property Law',
        year: '2025',
        description:
            'People facing property and trademark disputes often struggle to find clear, reliable legal information and the right professional support. I built a Property Law platform that allows users to search their case type, understand relevant laws to defend themselves, explore a database of previous cases, and connect directly with suitable lawyers. The platform also includes a trademark search feature that provides detailed information about registered marks, making legal awareness more accessible and practical.',  
        thumbnail: '/thumbnails/PL1.png',
        images: [
            '/thumbnails/PL1.png',
            '/thumbnails/PL2.png',
            '/thumbnails/PL3.png',
            '/thumbnails/PL4.png',
            '/thumbnails/PL5.png',
        ],
        tags: ['React', 'TypeScript', 'JavaScript','Tailwind CSS'],
        liveUrl: 'https://property-law-knhp.vercel.app/',
        githubUrl: 'https://github.com/Uditrao/Property_Law',
    },
    {
        id: 'ecommerce',
        title: 'SNEAKERFRESH',
        year: '2026 - Still working',
        description:
            'Boutique e-commerce often suffers from cluttered interfaces and friction-heavy checkout flows that dilute brand identity. I built SneakerFresh, a high-performance marketplace featuring a custom CSS design system, secure OTP-based authentication, and fluid Framer Motion animations. By integrating Razorpay for seamless payments and Cloudinary for optimized asset delivery, I created a focused, premium shopping experience that streamlines the journey from discovery to final purchase.',
        thumbnail: '/thumbnails/SN1.png',
        images: [
            '/thumbnails/SN1.png',
            '/thumbnails/SN2.png',
            '/thumbnails/SN3.png',
            '/thumbnails/SN4.png',
        ],
        tags: ['React', 'Framer Motion', ' Lucide React', 'Node.js', 'Express.js','MongoDB','JWT','Nodemailer','Razorpay'],
        liveUrl: '#',
        githubUrl: '#',
    },
]

export const stackItems = [
    'Next.js', 'React', 'TypeScript', 'Node.js',
    'MongoDB','Framer Motion', 'Figma', 'Python',
    'Express.js','JWT','Nodemailer','Razorpay','Cloudinary',
]
