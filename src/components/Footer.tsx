import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Github, Linkedin, Twitter, Mail } from 'lucide-react'

const Footer: React.FC = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com/yashtathe', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com/in/yashtathe', label: 'LinkedIn' },
    { icon: Twitter, href: 'https://twitter.com/yashtathe', label: 'Twitter' },
    { icon: Mail, href: 'mailto:yash.tathe@example.com', label: 'Email' },
  ]

  return (
    <motion.footer
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="bg-surface text-textSecondary py-12 px-4 md:px-8 border-t border-border shadow-inner"
    >
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="text-center md:text-left">
          <Link to="/" className="text-2xl font-bold text-primary hover:text-accent transition-colors duration-300">
            Yash Tathe
          </Link>
          <p className="mt-2 text-sm">Crafting exceptional digital experiences.</p>
          <p className="mt-1 text-xs">&copy; {new Date().getFullYear()} Yash Tathe. All rights reserved.</p>
        </div>

        <div className="flex flex-wrap justify-center md:justify-start gap-6">
          {socialLinks.map((social, index) => (
            <motion.a
              key={index}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-textSecondary hover:text-primary transition-colors duration-300"
              aria-label={social.label}
              whileHover={{ scale: 1.1, rotate: 5 }}
              whileTap={{ scale: 0.95 }}
            >
              <social.icon size={24} />
            </motion.a>
          ))}
        </div>

        <div className="text-center md:text-right">
          <h4 className="text-lg font-semibold text-text mb-2">Quick Links</h4>
          <ul className="space-y-1">
            <li><Link to="/about" className="hover:text-primary transition-colors duration-300">About</Link></li>
            <li><Link to="/projects" className="hover:text-primary transition-colors duration-300">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors duration-300">Contact</Link></li>
          </ul>
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
