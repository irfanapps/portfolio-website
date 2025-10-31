// app/components/Skills.tsx
import { skills } from '../data/portfolioData';

export default function Skills() {
    const skillCategories = {
        frontend: skills.filter(skill => skill.category === 'frontend'),
        backend: skills.filter(skill => skill.category === 'backend'),
        devops: skills.filter(skill => skill.category === 'devops'),
    };

    return (
        <section id="skills" className="section-padding bg-gray-50">
            <div className="container mx-auto">
                <div className="text-center mb-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
                        Skills & Technologies
                    </h2>
                    <div className="w-20 h-1 bg-blue-600 mx-auto"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {/* Frontend Skills */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                            Frontend
                        </h3>
                        <div className="space-y-4">
                            {skillCategories.frontend.map((skill) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-gray-700">{skill.name}</span>
                                        <span className="text-sm text-gray-600">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-blue-600 h-2 rounded-full"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Backend Skills */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                            Backend
                        </h3>
                        <div className="space-y-4">
                            {skillCategories.backend.map((skill) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-gray-700">{skill.name}</span>
                                        <span className="text-sm text-gray-600">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-green-600 h-2 rounded-full"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Tools */}
                    <div className="bg-white rounded-lg shadow-lg p-6">
                        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
                            DevOps
                        </h3>
                        <div className="space-y-4">
                            {skillCategories.devops.map((skill) => (
                                <div key={skill.name}>
                                    <div className="flex justify-between items-center mb-1">
                                        <span className="text-gray-700">{skill.name}</span>
                                        <span className="text-sm text-gray-600">{skill.level}%</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2">
                                        <div
                                            className="bg-purple-600 h-2 rounded-full"
                                            style={{ width: `${skill.level}%` }}
                                        ></div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}