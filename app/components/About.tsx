// app/components/About.tsx
import { personalInfo } from '../data/portfolioData';

export default function About() {
    return (
        <section id="about" className="section-padding bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        About Me
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="bg-white rounded-lg shadow-lg p-8">
                        <p className="text-lg text-gray-700 leading-relaxed mb-6">
                            {personalInfo.about}
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                            <div className="flex items-center">
                                <span className="font-semibold text-gray-800 mr-2">Email:</span>
                                <a href={`mailto:${personalInfo.email}`} className="text-blue-600 hover:underline">
                                    {personalInfo.email}
                                </a>
                            </div>

                            <div className="flex items-center">
                                <span className="font-semibold text-gray-800 mr-2">Location:</span>
                                <span className="text-gray-600">{personalInfo.location}</span>
                            </div>

                            <div className="flex items-center">
                                <span className="font-semibold text-gray-800 mr-2">Phone:</span>
                                <a href={`tel:${personalInfo.phone}`} className="text-blue-600 hover:underline">
                                    {personalInfo.phone}
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}