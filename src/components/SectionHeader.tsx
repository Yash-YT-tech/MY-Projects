import React from 'react'
import { motion } from 'framer-motion'

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, className }) => {
  const headerVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
  }

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.4 }}
      variants={headerVariants}
      className={`text-center mb-12 ${className}`}
    >
      {subtitle && (
        <motion.p
          className="text-accent text-lg font-medium mb-2"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          {subtitle}
        </motion.p>
      )}
      <motion.h2
        className="text-5xl md:text-6xl font-bold text-text leading-tight"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
      >
        {title}
      </motion.h2>
      <motion.div
        className="w-24 h-1 bg-primary mx-auto mt-6 rounded-full"
        initial={{ width: 0, opacity: 0 }}
        animate={{ width: '6rem', opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.7, ease: 'easeOut' }}
      />
    </motion.div>
  )
}

export default SectionHeader
