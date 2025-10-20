import React from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import { ArrowRight, Sparkles } from 'lucide-react'

const Home: React.FC = () => {
  const { scrollY } = useScroll()
  const parallaxY = useTransform(scrollY, [0, 500], [0, 100])
  const opacity = useTransform(scrollY, [0, 300], [1, 0])

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  }

  const buttonVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut', delay: 0.6 } },
  }

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-background to-surface">
      {/* Background Parallax Image */}
      <motion.div
        style={{ y: parallaxY, opacity }}
        className="absolute inset-0 z-0"
      >
        <img
          src="https://images.pexels.com/photos/1181244/pexels-photo-1181244.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
          alt="Abstract tech background"
          className="w-full h-full object-cover opacity-30"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <motion.h1
          initial="hidden"
          animate="visible"
          variants={textVariants}
          className="text-6xl md:text-8xl font-bold text-text leading-tight mb-6 drop-shadow-lg"
        >
          Hello, I'm <span className="text-primary">Yash Tathe</span>
        </motion.h1>
        <motion.p
          initial="hidden"
          animate="visible"
          variants={textVariants}
          transition={{ delay: 0.3 }}
          className="text-xl md:text-2xl text-textSecondary mb-10 max-w-2xl mx-auto"
        >
          A passionate Full-Stack Developer crafting immersive digital experiences with precision and creativity.
        </motion.p>
        <motion.div
          initial="hidden"
          animate="visible"
          variants={buttonVariants}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link to="/projects">
            <Button size="lg" className="flex items-center gap-2">
              View My Work <ArrowRight size={20} />
            </Button>
          </Link>
          <Link to="/contact">
            <Button variant="outline" size="lg" className="flex items-center gap-2">
              Let's Connect <Sparkles size={20} />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

export default Home
