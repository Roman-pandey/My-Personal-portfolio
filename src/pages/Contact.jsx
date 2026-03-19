import { motion } from 'framer-motion'
import { Mail, Phone, MapPin, Github, Linkedin, MessageCircle, Clock, Send, MessageSquare } from 'lucide-react'
import { useState } from 'react'
import { ScrollAnimation } from '@/components/ScrollAnimation'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState('idle') // 'idle' | 'success' | 'error'

  const handleSubmit = async (e) => {
    e.preventDefault()
    setIsSubmitting(true)

    try {
      const response = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      })

      if (response.ok) {
        setSubmitStatus('success')
        setFormData({ name: '', email: '', subject: '', message: '' })
      } else {
        setSubmitStatus('error')
      }
    } catch (error) {
      console.error('Error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
    }
  }

  const contactInfo = [
    { icon: <Mail className="w-5 h-5" />, label: 'Email', value: 'romanpandey836@gmail.com', link: 'mailto:romanpandey836@gmail.com' },
    { icon: <Phone className="w-5 h-5" />, label: 'Phone', value: '+917521946073', link: 'tel:+917521946073' },
    { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Phagwara, Punjab, India' },
    { icon: <Clock className="w-5 h-5" />, label: 'Time Zone', value: 'IST (UTC+5:30)' },
  ]

  const socialLinks = [
    { icon: <Github className="w-5 h-5" />, label: 'GitHub', link: 'https://github.com/Roman-pandey' },
    { icon: <Linkedin className="w-5 h-5" />, label: 'LinkedIn', link: 'https://www.linkedin.com/in/roman-pandey90/' },
    { icon: <MessageCircle className="w-5 h-5" />, label: 'WhatsApp', link: 'https://wa.me/+917521946073' },
  ]

  return (
    <div className="min-h-screen pt-16 sm:pt-20 px-4 max-w-6xl mx-auto pb-16 sm:pb-20">
      <div>
        <ScrollAnimation direction="down">
          <div className="flex items-center gap-3 mb-8 sm:mb-12">
            <MessageSquare className="w-7 h-7 sm:w-8 sm:h-8" />
            <h2 className="text-3xl sm:text-4xl font-bold gradient-text">Get in Touch</h2>
          </div>
        </ScrollAnimation>

        <div className="grid lg:grid-cols-[1fr,1.5fr] gap-8 sm:gap-12">
          {/* Left Column */}
          <div className="space-y-6 sm:space-y-8">
            <ScrollAnimation direction="left" delay={0.2}>
              <div className="bg-gray-800/50 p-5 sm:p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Contact Information</h3>
                <div className="space-y-3 sm:space-y-4">
                  {contactInfo.map((info, index) => (
                    <div key={info.label} className="group">
                      {info.link ? (
                        <a href={info.link} className="flex items-center space-x-3 p-2 sm:p-3 rounded-lg hover:bg-white/5 transition-colors">
                          <div className="text-gray-400 group-hover:text-white transition-colors">{info.icon}</div>
                          <div>
                            <p className="text-xs sm:text-sm text-gray-400">{info.label}</p>
                            <p className="text-sm sm:text-base text-white">{info.value}</p>
                          </div>
                        </a>
                      ) : (
                        <div className="flex items-center space-x-3 p-2 sm:p-3">
                          <div className="text-gray-400">{info.icon}</div>
                          <div>
                            <p className="text-xs sm:text-sm text-gray-400">{info.label}</p>
                            <p className="text-sm sm:text-base text-white">{info.value}</p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </ScrollAnimation>

            <ScrollAnimation direction="left" delay={0.4}>
              <div className="bg-gray-800/50 p-5 sm:p-6 rounded-xl backdrop-blur-sm border border-white/5 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300 hover:-translate-y-2">
                <h3 className="text-lg sm:text-xl font-semibold mb-4 sm:mb-6">Connect with Me</h3>
                <div className="flex flex-wrap gap-3 sm:gap-4">
                  {socialLinks.map((social, index) => (
                    <a
                      key={social.label}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 px-4 sm:px-5 py-3 bg-white/5 border border-white/10 rounded-2xl hover:bg-blue-500/10 hover:border-blue-500/30 hover:shadow-[0_0_20px_rgba(59,130,246,0.2)] transition-all duration-300 group flex-1 sm:flex-none justify-center sm:justify-start hover:-translate-y-1"
                    >
                      <span className="text-gray-400 group-hover:text-blue-400 group-hover:scale-110 transition-all duration-300">{social.icon}</span>
                      <span className="text-gray-400 group-hover:text-white font-medium transition-colors text-sm">{social.label}</span>
                    </a>
                  ))}
                </div>
              </div>
            </ScrollAnimation>
          </div>

          {/* Right Column - Form */}
          <ScrollAnimation direction="right" delay={0.4}>
            <div className="bg-gray-800/50 p-6 sm:p-8 rounded-xl backdrop-blur-sm border border-white/5 hover:border-blue-500/30 hover:shadow-[0_0_30px_rgba(59,130,246,0.15)] transition-all duration-300 hover:-translate-y-2 h-full">
            <h3 className="text-lg sm:text-xl font-semibold mb-6">Send a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5 sm:space-y-6">
              <div className="grid md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-2">Name</label>
                  <input
                    type="text"
                    id="name"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all duration-300 text-sm sm:text-base placeholder:text-gray-500"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-2">Email</label>
                  <input
                    type="email"
                    id="email"
                    required
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all duration-300 text-sm sm:text-base placeholder:text-gray-500"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">Subject</label>
                <input
                  type="text"
                  id="subject"
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all duration-300 text-sm sm:text-base placeholder:text-gray-500"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">Message</label>
                <textarea
                  id="message"
                  rows={6}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/50 outline-none transition-all duration-300 resize-none text-sm sm:text-base placeholder:text-gray-500"
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-6 py-4 bg-white text-black rounded-xl font-bold transition-all duration-300 hover:bg-gray-200 hover:shadow-[0_0_20px_rgba(255,255,255,0.2)] flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed text-sm sm:text-base hover:-translate-y-1"
              >
                {isSubmitting ? 'Sending...' : (<><Send className="w-4 h-4" />Send Message</>)}
              </button>

              {submitStatus === 'success' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-green-400 text-center text-sm sm:text-base"
                >
                  Message sent successfully! I'll get back to you soon.
                </motion.p>
              )}

              {submitStatus === 'error' && (
                <motion.p
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="text-red-400 text-center text-sm sm:text-base"
                >
                  Something went wrong. Please try again.
                </motion.p>
              )}
            </form>
            </div>
          </ScrollAnimation>
        </div>
      </div>
    </div>
  )
}

export default Contact
