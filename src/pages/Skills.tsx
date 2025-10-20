import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import {
  Code,
  Database,
  Cloud,
  GitBranch,
  Palette,
  Server,
  Zap,
} from 'lucide-react'

interface SkillCategory {
  name: string;
  icon: React.ElementType;
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    name: 'Frontend Development',
    icon: Palette,
    skills: ['React', 'Next.js', 'Vue.js', 'TypeScript', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Framer Motion', 'GSAP'],
  },
  {
    name: 'Backend Development',
    icon: Server,
    skills: ['Node.js', 'Express.js', 'Python', 'Django', 'Flask', 'Java', 'Spring Boot', 'RESTful APIs', 'GraphQL'],
  },
  {
    name: 'Databases',
    icon: Database,
    skills: ['PostgreSQL', 'MongoDB', 'MySQL', 'Redis', 'Supabase', 'Firebase'],
  },
  {
    name: 'Cloud & DevOps',
    icon: Cloud,
    skills: ['AWS', 'Docker', 'Kubernetes', 'Netlify', 'Vercel', 'CI/CD', 'Terraform'],
  },
  {
    name: 'Tools & Methodologies',
    icon: GitBranch,
    skills: ['Git', 'GitHub', 'Jira', 'Agile', 'Scrum', 'TDD', 'Webpack', 'Vite'],
  },
  {
    name: 'Other',
    icon: Zap,
    skills: ['WebSockets', 'Microservices', 'OAuth', 'Stripe API', 'SEO', 'Accessibility'],
  },
]

const Skills: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-background text-text">
      <div className="container mx-auto px-4">
        <SectionHeader
          subtitle="My Expertise"
          title="Technologies & Tools I Master"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {skillCategories.map((category, index) => (
            <ScrollReveal key={index} delay={0.1 * index} yOffset={30}>
              <motion.div
                className="bg-surface frosted-glass p-8 rounded-2xl border border-border shadow-surface-light flex flex-col h-full"
                whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(56, 189, 248, 0.3)' }}
                transition={{ duration: 0.3 }}
              >
                <div className="flex items-center mb-6">
                  <category.icon size={40} className="text-secondary mr-4" />
                  <h3 className="text-3xl font-semibold text-text">{category.name}</h3>
                </div>
                <ul className="grid grid-cols-2 gap-x-4 gap-y-3 text-textSecondary text-lg">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.li
                      key={skillIndex}
                      className="flex items-center"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.05 * skillIndex + 0.3, duration: 0.4 }}
                    >
                      <Code size={18} className="text-accent mr-2 flex-shrink-0" />
                      {skill}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
