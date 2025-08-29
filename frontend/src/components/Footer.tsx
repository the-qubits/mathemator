import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Sparkles, Github, Twitter, Mail, Heart } from 'lucide-react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  // const footerLinks = {
  //   product: [
  //     { name: 'Generator', href: '/generator' },
  //     { name: 'Gallery', href: '/gallery' },
  //     { name: 'Examples', href: '/#examples' },
  //     { name: 'Pricing', href: '/#pricing' }
  //   ],
  //   company: [
  //     { name: 'About', href: '/about' },
  //     { name: 'Blog', href: '/#blog' },
  //     { name: 'Careers', href: '/#careers' },
  //     { name: 'Contact', href: '/#contact' }
  //   ],
  //   resources: [
  //     { name: 'Documentation', href: '/#docs' },
  //     { name: 'API Reference', href: '/#api' },
  //     { name: 'Tutorials', href: '/#tutorials' },
  //     { name: 'Support', href: '/#support' }
  //   ],
  //   legal: [
  //     { name: 'Privacy Policy', href: '/#privacy' },
  //     { name: 'Terms of Service', href: '/#terms' },
  //     { name: 'Cookie Policy', href: '/#cookies' },
  //     { name: 'License', href: '/#license' }
  //   ]
  // }

  const socialLinks = [
    { name: 'GitHub', href: 'https://github.com/your-username/mathemator', icon: Github },
    { name: 'Twitter', href: 'https://twitter.com/mathemator', icon: Twitter },
    { name: 'Email', href: 'mailto:hello@mathemator.com', icon: Mail }
  ]

  return (
    <footer className="bg-bg-secondary/50 border-t border-bg-border/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-6">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-neon-green to-neon-cyan rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <Sparkles className="w-6 h-6 text-bg-primary" />
              </motion.div>
              <span className="text-2xl font-bold neon-text">Mathemator</span>
            </Link>
            <p className="text-text-secondary mb-6 max-w-md">
              Transform your ideas into stunning mathematical animations with AI-powered generation. 
              Create beautiful visualizations without writing code.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-bg-tertiary border border-bg-border rounded-lg flex items-center justify-center text-text-secondary hover:text-neon-green hover:border-neon-green/30 transition-all duration-200"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Footer Links */}
          {/* {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-4">
                {category}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-text-secondary hover:text-neon-cyan transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))} */}
        </div>

        {/* Newsletter Section
        <motion.div
          className="bg-gradient-to-r from-bg-card to-bg-tertiary border border-bg-border rounded-xl p-8 mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <div className="text-center">
            <h3 className="text-2xl font-bold text-text-primary mb-2">
              Stay Updated
            </h3>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">
              Get the latest updates on new features, tutorials, and mathematical animations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="input-field flex-1"
              />
              <button className="btn-primary whitespace-nowrap">
                Subscribe
              </button>
            </div>
          </div>
        </motion.div> */}

        {/* Bottom Section */}
        <div className="pt-8 border-t border-bg-border/50">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="flex items-center space-x-2 text-text-secondary text-sm">
              <span>© {currentYear} Mathemator. All rights reserved.</span>
            </div>
            
            <div className="flex items-center space-x-2 text-text-secondary text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-red-500 animate-pulse" />
              <span>and</span>
              <span>by Qubits</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="relative">
        <motion.div
          className="absolute -top-4 left-1/4 w-2 h-2 bg-neon-green rounded-full opacity-60"
          animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 3, repeat: Infinity }}
        />
        <motion.div
          className="absolute -top-8 right-1/3 w-1 h-1 bg-neon-pink rounded-full opacity-40"
          animate={{ scale: [1, 2, 1], opacity: [0.4, 0.8, 0.4] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
        />
        <motion.div
          className="absolute -top-6 right-1/4 w-1.5 h-1.5 bg-neon-cyan rounded-full opacity-50"
          animate={{ scale: [1, 1.8, 1], opacity: [0.5, 0.9, 0.5] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: 2 }}
        />
      </div>
    </footer>
  )
}

export default Footer
