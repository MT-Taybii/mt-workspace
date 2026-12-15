
import { useState } from 'react'
import './Skills.css'

function Skills() {

    const [activeCategory, setActiveCategory] = useState(null)

    const skillCategories = [
        {
            title: 'Frontend Development',
            skills: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Responsive Design', 'UI Development']
        },
        {
            title: 'Backend Development',
            skills: ['Node.js', 'Express.js', 'REST APIs', 'API Integration', 'Server-side Development']
        },
        {
            title: 'Database Management',
            skills: ['MongoDB', 'Mongoose', 'Database Design', 'CRUD Operations']
        },
        {
            title: 'SEO & Search Optimization',
            skills: ['On-Page SEO', 'Technical SEO', 'Schema Markup', 'Structured Data', 'Google Search Console', 'Performance Optimization']
        },
        {
            title: 'Security & Authentication',
            skills: ['Authentication', 'Authorization', 'JWT', 'Password Hashing', 'Input Validation', 'API Security']
        },
        {
            title: 'Software Development Practices',
            skills: ['Clean Code', 'Debugging', 'Testing', 'Code Optimization', 'Responsive Development', 'Problem Solving']
        },
        {
            title: 'Development Tools & Version Control',
            skills: ['Git', 'GitHub', 'VS Code', 'npm', 'Postman']
        },
        {
            title: 'Cloud, DevOps & Deployment',
            skills: ['AWS', 'Microsoft Azure', 'Google Cloud', 'DigitalOcean', 'Docker', 'Kubernetes', 'CI/CD', 'Linux', 'Nginx', 'Cloudflare']
        }
    ]

    function toggleCategory(index) {
        setActiveCategory(
            activeCategory === index ? null : index
        )
    }

    return (
        <section className="skills" id="skills">

            <div className="skills-container">
                {[0, 1].map((column) => (
                    <div className="skills-column" key={column}>
                        {skillCategories
                            .filter((_, index) => index % 2 === column)
                            .map((category, index) => {
                                const categoryIndex = index * 2 + column

                                return (
                                    <div
                                        className={`skill-card ${activeCategory === categoryIndex ? 'active' : ''}`}
                                        key={category.title}
                                        onClick={() => toggleCategory(categoryIndex)}
                                    >
                                        <h3>{category.title}</h3>

                                        <div className="skill-list">
                                            {category.skills.map((skill) => (
                                                <a key={skill} href={`https://www.google.com/search?q=${encodeURIComponent(`What is the role of ${skill} in web development?`

                                                )}`}
                                                target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()}
                                                >
                                                    {skill}
                                                </a>
                                            ))}
                                        </div>
                                    </div>
                                )
                            })}
                    </div>
                ))}
            </div>

        </section>
    )
}

export default Skills
