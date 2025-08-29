import React from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles, Zap, Eye, Download, Brain, Code, Play } from 'lucide-react'

const Home: React.FC = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered',
      description: 'Advanced AI understands your creative vision and translates it into stunning animations',
      color: 'from-neon-green to-neon-cyan'
    },
    {
      icon: Code,
      title: 'Manim Generated',
      description: 'Professional mathematical animations created with the powerful Manim library',
      color: 'from-neon-pink to-neon-purple'
    },
    {
      icon: Eye,
      title: 'Real-time Preview',
      description: 'Watch your animations come to life as they\'re being generated',
      color: 'from-neon-orange to-neon-yellow'
    },
    {
      icon: Download,
      title: 'Multiple Formats',
      description: 'Export your animations in MP4, GIF, or SVG formats',
      color: 'from-neon-cyan to-neon-green'
    }
  ]

  const examples = [
    {
      title: 'Mathematical Functions',
      description: 'Beautiful visualizations of complex mathematical concepts',
      image: '/api/placeholder/400/300',
      category: 'mathematical'
    },
    {
      title: 'Geometric Constructions',
      description: 'Elegant geometric shapes and transformations',
      image: '/api/placeholder/400/300',
      category: 'geometric'
    },
    {
      title: 'Physical Simulations',
      description: 'Realistic physics-based animations and simulations',
      image: '/api/placeholder/400/300',
      category: 'physical'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <motion.h1
              className="text-5xl md:text-7xl font-bold mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="neon-text">Transform</span> Your Ideas Into
              <br />
              <span className="text-text-primary">Stunning Animations</span>
            </motion.h1>
            
            <motion.p
              className="text-xl md:text-2xl text-text-secondary mb-8 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Create professional mathematical animations from simple text prompts using AI and Manim. 
              Perfect for educators, researchers, and content creators.
            </motion.p>
            
            <motion.div
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <Link to="/generator" className="btn-primary group">
                <span>Start Creating</span>
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
              </Link>
              
              {/* <Link to="/gallery" className="btn-secondary">
                <Eye className="w-5 h-5 mr-2" />
                <span>View Gallery</span>
              </Link> */}
            </motion.div>
          </div>
        </div>

        {/* Floating Elements */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-32 h-32 bg-neon-green/10 rounded-full blur-3xl"
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-neon-pink/10 rounded-full blur-3xl"
          animate={{ scale: [1.2, 1, 1.2], opacity: [0.6, 0.3, 0.6] }}
          transition={{ duration: 5, repeat: Infinity, delay: 1 }}
        />
      </section>

      {/* Features Section */}
      <section className="py-20 bg-bg-secondary/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              Powered by <span className="neon-text">Cutting-Edge</span> Technology
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              This platform combines the latest AI advancements with professional animation tools
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                className="card group hover:scale-105 transition-transform duration-300"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <feature.icon className="w-8 h-8 text-bg-primary" />
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-text-secondary leading-relaxed">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Examples Section */}
      {/* <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-4">
              See What You Can <span className="neon-text">Create</span>
            </h2>
            <p className="text-xl text-text-secondary max-w-2xl mx-auto">
              Explore examples of animations generated with our platform
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {examples.map((example, index) => (
              <motion.div
                key={example.title}
                className="card group cursor-pointer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
                whileHover={{ y: -10 }}
              >
                <div className="relative overflow-hidden rounded-lg mb-4">
                  <div className="w-full h-48 bg-gradient-to-br from-bg-secondary to-bg-tertiary flex items-center justify-center">
                    <Play className="w-16 h-16 text-neon-green opacity-60" />
                  </div>
                  <div className="absolute top-2 right-2 px-2 py-1 bg-neon-green/20 border border-neon-green/30 rounded-full">
                    <span className="text-xs text-neon-green font-medium">{example.category}</span>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">{example.title}</h3>
                <p className="text-text-secondary text-sm">{example.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section> */}
    </div>
  )
}

export default Home
