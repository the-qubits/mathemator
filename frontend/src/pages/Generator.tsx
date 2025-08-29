import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Sparkles, Zap, Settings, Play, Download, Clock, AlertCircle, CheckCircle } from 'lucide-react'
import axios from 'axios'

interface Animation {
  id: string
  prompt: string
  quality: string
  duration: number
  status: 'queued' | 'processing' | 'completed' | 'failed'
  timestamp: string
  completed_at?: string
  file_path?: string
}

const Generator: React.FC = () => {
  const [prompt, setPrompt] = useState('')
  const [quality, setQuality] = useState('medium_quality')
  const [duration, setDuration] = useState(10)
  const [showAdvanced, setShowAdvanced] = useState(false)
  const [animations, setAnimations] = useState<Animation[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const qualityOptions = [
    { value: 'low_quality', label: 'Low Quality', description: 'Fast generation, basic quality' },
    { value: 'medium_quality', label: 'Medium Quality', description: 'Balanced speed and quality' },
    { value: 'production', label: 'Production', description: 'High quality, slower generation' }
  ]

  const examplePrompts = [
    'Create a bouncing ball with a trail effect',
    'Show the derivative of x² as the slope changes',
    'Animate a rotating cube with neon edges',
    'Create a wave pattern with particles',
    'Show a circle transforming into a square',
    'Animate the golden ratio spiral'
  ]

  const generateAnimation = async (promptText: string, qualityValue: string, durationValue: number) => {
    try {
      setLoading(true)
      setError(null)

      const response = await axios.post('http://localhost:5000/api/generate', {
        prompt: promptText,
        quality: qualityValue,
        duration: durationValue
      })

      const newAnimation: Animation = {
        id: response.data.animation_id,
        prompt: promptText,
        quality: qualityValue,
        duration: durationValue,
        status: 'queued',
        timestamp: new Date().toISOString()
      }

      setAnimations(prev => [newAnimation, ...prev])
      
      // Poll for status updates
      pollAnimationStatus(newAnimation.id)
      
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to generate animation'
      setError(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const pollAnimationStatus = async (animationId: string) => {
    const checkStatus = async () => {
      try {
        const response = await axios.get(`http://localhost:5000/api/status/${animationId}`)
        const status = response.data.status
        
        setAnimations(prev => prev.map(anim => 
          anim.id === animationId ? { ...anim, status, ...response.data } : anim
        ))
        
        if (status === 'completed' || status === 'failed') {
          return // Stop polling
        }
        
        // Continue polling
        setTimeout(checkStatus, 2000)
      } catch (err) {
        console.error('Error checking status:', err)
      }
    }
    
    setTimeout(checkStatus, 2000)
  }

  const downloadAnimation = async (animationId: string) => {
    try {
      const animation = animations.find(anim => anim.id === animationId)
      if (!animation || animation.status !== 'completed') {
        setError('Animation not ready for download')
        return
      }

      const response = await axios.get(`http://localhost:5000/api/download/${animationId}`, {
        responseType: 'blob'
      })

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `animation_${animationId}.mp4`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to download animation'
      setError(errorMessage)
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!prompt.trim()) return
    
    await generateAnimation(prompt.trim(), quality, duration)
    setPrompt('')
  }

  const handleExampleClick = (examplePrompt: string) => {
    setPrompt(examplePrompt)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'queued':
        return <Clock className="w-5 h-5 text-neon-orange" />
      case 'processing':
        return <Play className="w-5 h-5 text-neon-cyan animate-pulse" />
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-neon-green" />
      case 'failed':
        return <AlertCircle className="w-5 h-5 text-red-500" />
      default:
        return null
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'queued':
        return 'border-neon-orange/30 bg-neon-orange/10'
      case 'processing':
        return 'border-neon-cyan/30 bg-neon-cyan/10'
      case 'completed':
        return 'border-neon-green/30 bg-neon-green/10'
      case 'failed':
        return 'border-red-500/30 bg-red-500/10'
      default:
        return 'border-bg-border'
    }
  }

  return (
    <div className="min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="neon-text">Create</span> Your Animation
          </h1>
          <p className="text-xl text-text-secondary max-w-2xl mx-auto">
            Describe what you want to see, and our AI will bring it to life with stunning Manim animations
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Generator Form */}
          <div className="lg:col-span-2">
            <motion.div
              className="card"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Prompt Input */}
                <div>
                  <label htmlFor="prompt" className="block text-sm font-medium text-text-secondary mb-2">
                    Describe Your Animation
                  </label>
                  <textarea
                    id="prompt"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="e.g., Create a bouncing ball with a trail effect..."
                    className="w-full h-32 px-4 py-3 bg-bg-secondary border border-bg-border rounded-lg text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-neon-green focus:border-transparent resize-none"
                    required
                  />
                </div>

                {/* Quality and Duration */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="quality" className="block text-sm font-medium text-text-secondary mb-2">
                      Quality
                    </label>
                    <select
                      id="quality"
                      value={quality}
                      onChange={(e) => setQuality(e.target.value)}
                      className="w-full px-4 py-3 bg-bg-secondary border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-neon-green focus:border-transparent"
                    >
                      {qualityOptions.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="duration" className="block text-sm font-medium text-text-secondary mb-2">
                      Duration (seconds)
                    </label>
                    <input
                      type="number"
                      id="duration"
                      value={duration}
                      onChange={(e) => setDuration(Number(e.target.value))}
                      min="1"
                      max="60"
                      className="w-full px-4 py-3 bg-bg-secondary border border-bg-border rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-neon-green focus:border-transparent"
                    />
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={loading || !prompt.trim()}
                  className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="flex items-center justify-center space-x-2">
                      <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      <span>Generating...</span>
                    </div>
                  ) : (
                    <div className="flex items-center justify-center space-x-2">
                      <Sparkles className="w-5 h-5" />
                      <span>Generate Animation</span>
                    </div>
                  )}
                </button>
              </form>
            </motion.div>

            {/* Example Prompts */}
            <motion.div
              className="mt-8"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <h3 className="text-lg font-semibold text-text-primary mb-4">Try These Examples</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {examplePrompts.map((examplePrompt, index) => (
                  <button
                    key={index}
                    onClick={() => handleExampleClick(examplePrompt)}
                    className="p-3 text-left bg-bg-secondary hover:bg-bg-tertiary border border-bg-border rounded-lg text-text-secondary hover:text-neon-green transition-all duration-200"
                  >
                    {examplePrompt}
                  </button>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Animations List */}
          <div className="lg:col-span-1">
            <motion.div
              className="card"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <h3 className="text-lg font-semibold text-text-primary mb-4">Your Animations</h3>
              
              {error && (
                <div className="mb-4 p-3 bg-red-500/10 border border-red-500/30 rounded-lg text-red-400 text-sm">
                  {error}
                </div>
              )}

              {animations.length === 0 ? (
                <div className="text-center py-8 text-text-secondary">
                  <Sparkles className="w-12 h-12 mx-auto mb-4 opacity-50" />
                  <p>No animations yet</p>
                  <p className="text-sm">Create your first animation above!</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {animations.map((animation) => (
                    <div
                      key={animation.id}
                      className={`p-4 border rounded-lg ${getStatusColor(animation.status)}`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          {getStatusIcon(animation.status)}
                          <span className="text-sm font-medium text-text-primary">
                            {animation.status.charAt(0).toUpperCase() + animation.status.slice(1)}
                          </span>
                        </div>
                        <span className="text-xs text-text-secondary">
                          {new Date(animation.timestamp).toLocaleTimeString()}
                        </span>
                      </div>
                      
                      <p className="text-sm text-text-secondary mb-3 line-clamp-2">
                        {animation.prompt}
                      </p>
                      
                      <div className="flex items-center justify-between text-xs text-text-secondary">
                        <span>{animation.quality.replace('_', ' ')}</span>
                        <span>{animation.duration}s</span>
                      </div>
                      
                      {animation.status === 'completed' && (
                        <button
                          onClick={() => downloadAnimation(animation.id)}
                          className="mt-3 w-full btn-secondary text-sm py-2"
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Download
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Generator
