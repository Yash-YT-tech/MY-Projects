import React from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import { Briefcase, GraduationCap, Lightbulb, Code } from 'lucide-react'

const About: React.FC = () => {
  const featureItems = [
    {
      icon: Briefcase,
      title: 'Professional Experience',
      description: 'Bringing innovative solutions to complex challenges across various industries.',
    },
    {
      icon: GraduationCap,
      title: 'Continuous Learning',
      description: 'Always exploring new technologies and methodologies to stay ahead.',
    },
    {
      icon: Lightbulb,
      title: 'Creative Problem Solver',
      description: 'Approaching every project with a fresh perspective and a drive for excellence.',
    },
    {
      icon: Code,
      title: 'Clean Code Advocate',
      description: 'Writing maintainable, scalable, and efficient code is my core principle.',
    },
  ]

  return (
    <section className="py-20 md:py-32 bg-background text-text">
      <div className="container mx-auto px-4">
        <SectionHeader
          subtitle="Who I Am"
          title="A Glimpse Into My Journey"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mt-16">
          <ScrollReveal delay={0.2} className="relative group rounded-3xl overflow-hidden shadow-surface-dark border border-border">
            <img
              src="https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
              alt="Yash Tathe working"
              className="w-full h-full object-cover rounded-3xl transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
              <h3 className="text-3xl font-bold text-white drop-shadow-lg">Yash Tathe</h3>
            </div>
          </ScrollReveal>

          <div className="space-y-8">
            <ScrollReveal delay={0.4}>
              <p className="text-lg text-textSecondary leading-relaxed">
                Hello! I'm Yash Tathe, a dedicated Full-Stack Developer with a passion for building
                beautiful, functional, and user-centric web applications. My journey in software
                development began with a fascination for how technology can solve real-world problems
                and enhance human experiences.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.6}>
              <p className="text-lg text-textSecondary leading-relaxed">
                Over the years, I've honed my skills across the entire development stack, from crafting
                pixel-perfect front-end interfaces with modern JavaScript frameworks like React, to
                designing robust and scalable back-end systems with Node.js and various database technologies.
                I thrive in environments where I can continuously learn, innovate, and contribute to impactful projects.
              </p>
            </ScrollReveal>
            <ScrollReveal delay={0.8}>
              <p className="text-lg text-textSecondary leading-relaxed">
                My approach is always collaborative, focusing on understanding client needs and translating
                them into elegant technical solutions. I believe in clean code, efficient workflows, and
                a relentless pursuit of excellence in every line of code I write.
              </p>
            </ScrollReveal>
          </div>
        </div>

        <div className="mt-24">
          <SectionHeader
            subtitle="My Philosophy"
            title="What Drives My Work"
            className="mb-16"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {featureItems.map((item, index) => (
              <ScrollReveal key={index} delay={0.1 * index} yOffset={30}>
                <motion.div
                  className="bg-surface frosted-glass p-8 rounded-2xl border border-border shadow-surface-light flex flex-col items-center text-center h-full"
                  whileHover={{ scale: 1.03, boxShadow: '0 0 25px rgba(158, 127, 255, 0.3)' }}
                  transition={{ duration: 0.3 }}
                >
                  <item.icon size={48} className="text-primary mb-6" />
                  <h3 className="text-2xl font-semibold text-text mb-3">{item.title}</h3>
                  <p className="text-textSecondary leading-relaxed">{item.description}</p>
                </motion.div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
