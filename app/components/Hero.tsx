// app/components/Hero.tsx
import Image from 'next/image';
import { Download, ArrowRight } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';
import Link from 'next/link';

export default function Hero() {
    return (
        <section id="home" className="min-h-screen flex items-center justify-center section-padding pt-20">
            <div className="container mx-auto text-center">
                <div className="max-w-4xl mx-auto">
                    {/* Profile Image */}
                    <div className="mb-8">
                        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden border-4 border-white shadow-lg">
                            <Image
                                src="/images/irfanapps.png"
                                alt="Profile"
                                width={128}
                                height={128}
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>

                    {/* Title and Description */}
                    <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
                        {personalInfo.name}
                    </h1>
                    <h2 className="text-xl md:text-2xl text-blue-600 mb-6">
                        {personalInfo.title}
                    </h2>
                    <p className="text-lg text-gray-600 mb-8 max-w-2xl mx-auto">
                        {personalInfo.about}
                    </p>

                    {/* CTA Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            href="#projects"
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                        >
                            View My Work
                            <ArrowRight size={20} />
                        </Link>
                        <Link
                            href="/resume.pdf"
                            download
                            className="border-2 border-gray-300 text-gray-700 px-8 py-3 rounded-lg hover:border-blue-600 hover:text-blue-600 transition-colors flex items-center gap-2"
                        >
                            Download CV
                            <Download size={20} />
                        </Link>
                    </div>

                    {/* Social Links */}
                    <div className="flex justify-center space-x-6 mt-8">
                        <Link
                            href={personalInfo.socialLinks.github}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            <span className="text-lg">GitHub</span>
                        </Link>
                        <Link
                            href={personalInfo.socialLinks.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-gray-600 hover:text-blue-600 transition-colors"
                        >
                            <span className="text-lg">LinkedIn</span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}