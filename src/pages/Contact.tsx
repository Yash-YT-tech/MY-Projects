import React, { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeader from '../components/SectionHeader'
import ScrollReveal from '../components/ScrollReveal'
import Button from '../components/Button'
import { Mail, Phone, MapPin, Send } from 'lucide-react'

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus('idle')

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000)) // 2-second delay
      console.log('Form submitted:', formData)
      setSubmitStatus('success')
      setFormData({ name: '', email: '', subject: '', message: '' }) // Clear form
    } catch (error) {
      console.error('Form submission error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    { icon: Mail, text: 'yash.tathe@example.com', link: 'mailto:yash.tathe@example.com' },
    { icon: Phone, text: '+1 (555) 123-4567', link: 'tel:+15551234567' },
    { icon: MapPin, text: 'Pune, India', link: 'https://maps.google.com/?q=Pune,India' },
  ]

  return (
    <section className="py-20 md:py-32 bg-background text-text">
      <div className="container mx-auto px-4">
        <SectionHeader
          subtitle="Get In Touch"
          title="Let's Build Something Amazing Together"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">
          <div className="space-y-8">
            <ScrollReveal delay={0.2}>
              <p className="text-lg text-textSecondary leading-relaxed">
                Whether you have a project in mind, a question, or just want to say hello,
                I'd love to hear from you. Feel free to reach out through the form or
                connect with me via the details below.
              </p>
            </ScrollReveal>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <ScrollReveal key={index} delay={0.3 + index * 0.1}>
                  <motion.a
                    href={item.link}
                    target={item.link.startsWith('http') ? '_blank' : '_self'}
                    rel={item.link.startsWith('http') ? 'noopener noreferrer' : ''}
                    className="flex items-center gap-4 text-text hover:text-primary transition-colors duration-300 group"
                    whileHover={{ x: 5 }}
                  >
                    <item.icon size={28} className="text-primary group-hover:text-accent transition-colors duration-300" />
                    <span className="text-xl font-medium">{item.text}</span>
                  </motion.a>
                </ScrollReveal>
              ))}
            </div>

            <ScrollReveal delay={0.6}>
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-surface-dark border border-border">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3782.255992763099!2d73.8790996148931!3d18.56250008739299!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bc2c07c7e0d0d0d%3A0x123456789abcdef!2sPune%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sus!4v1678901234567!5m2!1sen!2sus"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Pune, India on Google Maps"
                  className="rounded-2xl"
                ></iframe>
              </div>
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.4}>
            <motion.form
              onSubmit={handleSubmit}
              className="bg-surface frosted-glass p-8 md:p-10 rounded-3xl shadow-surface-dark border border-border space-y-6"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h3 className="text-4xl font-bold text-text mb-6 text-center">Send a Message</h3>

              <div>
                <label htmlFor="name" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-background border border-border text-text focus:border-primary focus:ring-primary transition-all duration-300"
                  placeholder="John Doe"
                  aria-label="Your Name"
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-background border border-border text-text focus:border-primary focus:ring-primary transition-all duration-300"
                  placeholder="john.doe@example.com"
                  aria-label="Your Email"
                />
              </div>

              <div>
                <label htmlFor="subject" className="block text-textSecondary text-sm font-medium mb-2">
                  Subject
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full p-4 rounded-xl bg-background border border-border text-text focus:border-primary focus:ring-primary transition-all duration-300"
                  placeholder="Project Inquiry"
                  aria-label="Subject"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-textSecondary text-sm font-medium mb-2">
                  Your Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full p-4 rounded-xl bg-background border border-border text-text focus:border-primary focus:ring-primary transition-all duration-300 resize-y"
                  placeholder="Tell me about your project..."
                  aria-label="Your Message"
                ></textarea>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full flex items-center justify-center gap-2"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <motion.span
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                    className="inline-block w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                    aria-label="Submitting"
                  />
                ) : (
                  <>
                    Send Message <Send size={20} />
                  </>
                )}
              </Button>

              {submitStatus === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-success text-center mt-4 font-medium"
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}
              {submitStatus === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-error text-center mt-4 font-medium"
                >
                  Failed to send message. Please try again later.
                </motion.p>
              )}
            </motion.form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}

export default Contact
