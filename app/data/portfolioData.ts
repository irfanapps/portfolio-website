// app/data/portfolioData.ts
export interface Project {
    id: number;
    title: string;
    description: string;
    technologies: string[];
    image: string;
    githubUrl: string;
    liveUrl?: string;
}

export interface Skill {
    name: string;
    level: number;
    category: 'frontend' | 'backend' | 'devops';
}

export const personalInfo = {
    name: 'IrfanApps',
    title: 'Web Developer',
    email: 'irfanapps@example.com',
    phone: '+62 812-0010-0010',
    location: 'Jakarta, Indonesia',
    about: 'We are passionate web developers with experience in building modern web applications using React, Next.js, laravel and Wordpress.',
    socialLinks: {
        github: 'https://github.com/irfanapps',
        linkedin: '#',
        twitter: '#',
    },
};

export const projects: Project[] = [
    {
        id: 1,
        title: 'CBT Exam',
        description: 'Complete e-commerce website with shopping cart and payment integration..',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Stripe'],
        image: '/images/projects/portfolio_projects1.png',
        githubUrl: 'https://github.com/yourusername/ecommerce',
        liveUrl: 'https://yourecommerce.vercel.app',
    },
    {
        id: 2,
        title: 'Task Management App',
        description: 'Task management application with drag and drop functionality.',
        technologies: ['React', 'Redux', 'Material UI', 'Firebase'],
        image: '/images/projects/portfolio_projects2.png',
        githubUrl: 'https://github.com/yourusername/taskapp',
    },
    {
        id: 3,
        title: 'Personal Blog',
        description: 'A modern blog built with Next.js and Markdown for content management.',
        technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Markdown'],
        image: '/images/projects/portfolio_projects3.png',
        githubUrl: 'https://github.com/yourusername/blog',
        liveUrl: 'https://yourblog.vercel.app',
    },
    {
        id: 4,
        title: 'Weather Dashboard',
        description: 'Real-time weather application with location-based forecasts.',
        technologies: ['React', 'OpenWeather API', 'CSS'],
        image: '/images/projects/portfolio_projects4.png',
        githubUrl: 'https://github.com/yourusername/weather',
    },
    {
        id: 5,
        title: 'E-Learning Platform',
        description: 'Online learning platform with course management and video streaming.',
        technologies: ['Laravel', 'MySQL', 'Bootstrap', 'PHP'],
        image: '/images/projects/portfolio_projects5.png',
        githubUrl: 'https://github.com/yourusername/elearning',
        liveUrl: 'https://yourelearning.com',
    },
    {
        id: 6,
        title: 'Social Media Dashboard',
        description: 'Analytics dashboard for social media management with real-time data visualization.',
        technologies: ['React', 'D3.js', 'Node.js', 'MongoDB'],
        image: '/images/projects/portfolio_projects6.png',
        githubUrl: 'https://github.com/yourusername/social-dashboard',
        liveUrl: 'https://yoursocialdashboard.vercel.app',
    },
    {
        id: 7,
        title: 'Restaurant POS System',
        description: 'Point of sale system for restaurants with inventory management and order tracking.',
        technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Socket.io'],
        image: '/images/projects/portfolio_projects7.png',
        githubUrl: 'https://github.com/yourusername/restaurant-pos',
    },
    {
        id: 8,
        title: 'Real Estate Website',
        description: 'Property listing website with search filters, maps integration, and user authentication.',
        technologies: ['Next.js', 'Prisma', 'PostgreSQL', 'Mapbox'],
        image: '/images/projects/portfolio_projects8.png',
        githubUrl: 'https://github.com/yourusername/real-estate',
        liveUrl: 'https://yourrealestate.com',
    },
    {
        id: 9,
        title: 'API Microservices',
        description: 'Design , manage API Microservices .',
        technologies: ['Golang', 'AWS', 'Docker'],
        image: '/images/projects/portfolio_projects9.png',
        githubUrl: 'https://github.com/yourusername/real-estate',
        liveUrl: 'https://yourrealestate.com',
    },
];

export const skills: Skill[] = [
    { name: 'HTML/CSS', level: 90, category: 'frontend' },
    { name: 'JavaScript', level: 85, category: 'frontend' },
    { name: 'React', level: 80, category: 'frontend' },
    { name: 'Wordpress', level: 80, category: 'frontend' },
    { name: 'Next.js', level: 75, category: 'frontend' },
    { name: 'Laravel', level: 85, category: 'backend' },
    { name: 'Go', level: 70, category: 'backend' },
    { name: 'TypeScript', level: 75, category: 'frontend' },
    { name: 'Tailwind CSS', level: 75, category: 'frontend' },
    { name: 'Git', level: 85, category: 'devops' },
    { name: 'Docker', level: 80, category: 'devops' },
    { name: 'AWS', level: 70, category: 'devops' },
];