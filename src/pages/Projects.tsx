import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import { ExternalLink, Github } from 'lucide-react'

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  liveLink?: string;
  githubLink?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-featured e-commerce solution with user authentication, product management, and secure payment gateway integration.',
    image: 'https://images.pexels.com/photos/380769/pexels-photo-380769.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'An intuitive task management application with drag-and-drop functionality, real-time updates, and collaborative features.',
    image: 'https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Vue.js', 'Firebase', 'WebSockets'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 3,
    title: 'AI-Powered Chatbot',
    description: 'A conversational AI chatbot integrated with natural language processing for customer support and interactive user experiences.',
    image: 'https://images.pexels.com/photos/7375/startup-photos.jpg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Python', 'Flask', 'OpenAI API', 'React'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 4,
    title: 'Portfolio Website V2',
    description: 'The second iteration of my personal portfolio, focusing on enhanced animations, performance, and a refined user interface.',
    image: 'https://images.pexels.com/photos/1779487/pexels-photo-1779487.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Next.js', 'Tailwind CSS', 'Framer Motion'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 5,
    title: 'Recipe Sharing Platform',
    description: 'A community-driven platform for sharing and discovering recipes, featuring user profiles, ratings, and search functionality.',
    image: 'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['Angular', 'Spring Boot', 'PostgreSQL'],
    liveLink: '#',
    githubLink: '#',
  },
  {
    id: 6,
    title: 'Real-time Analytics Dashboard',
    description: 'A dynamic dashboard displaying real-time data visualizations and metrics for business intelligence.',
    image: 'https://images.pexels.com/photos/3861969/pexels-photo-3861969.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2',
    tags: ['React', 'D3.js', 'WebSockets', 'Kafka'],
    liveLink: '#',
    githubLink: '#',
  },
]

const Projects: React.FC = () => {
  return (
    <section className="py-20 md:py-32 bg-background text-text">
      <div className="container mx-auto px-4">
        <SectionHeader
          subtitle="My Creations"
          title="Featured Projects & Case Studies"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mt-16">
          {projects.map((project, index) => (
            <ScrollReveal key={project.id} delay={0.1 * index} yOffset={30}>
              <motion.div
                className="bg-surface frosted-glass rounded-2xl overflow-hidden shadow-surface-dark border border-border flex flex-col h-full"
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(158, 127, 255, 0.4)' }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background/70 to-transparent" />
                </div>
                <div className="p-6 flex-grow flex flex-col">
                  <h3 className="text-3xl font-semibold text-text mb-3 leading-tight">{project.title}</h3>
                  <p className="text-textSecondary mb-4 flex-grow">{project.description}</p>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tags.map((tag, tagIndex) => (
                      <span
                        key={tagIndex}
                        className="bg-primary/20 text-primary text-xs font-medium px-3 py-1 rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex gap-4 mt-auto">
                    {project.liveLink && (
                      <a href={project.liveLink} target="_blank" rel="noopener noreferrer">
                        <Button variant="primary" size="sm" className="flex items-center gap-2">
                          Live Demo <ExternalLink size={16} />
                        </Button>
                      </a>
                    )}
                    {project.githubLink && (
                      <a href={project.githubLink} target="_blank" rel="noopener noreferrer">
                        <Button variant="outline" size="sm" className="flex items-center gap-2">
                          GitHub <Github size={16} />
                        </Button>
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
