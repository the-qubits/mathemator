import React from 'react'
import { motion } from 'framer-motion'
import { Download, Clock, Play, CheckCircle, AlertCircle, Eye } from 'lucide-react'
import { Animation } from '../contexts/AnimationContext'

interface AnimationCardProps {
  animation: Animation
  onDownload: () => void
}

const AnimationCard: React.FC<AnimationCardProps> = ({ animation, onDownload }) => {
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
        return 'border-neon-orange/30 bg-neon-orange/5'
      case 'processing':
        return 'border-neon-cyan/30 bg-neon-cyan/5'
      case 'completed':
        return 'border-neon-green/30 bg-neon-green/5'
      case 'failed':
        return 'border-red-500/30 bg-red-500/5'
      default:
        return 'border-bg-border'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'queued':
        return 'Queued'
      case 'processing':
        return 'Processing'
      case 'completed':
        return 'Ready'
      case 'failed':
        return 'Failed'
      default:
        return status
    }
  }

  const formatTimestamp = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))
    
    if (diffInMinutes < 1) return 'Just now'
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return date.toLocaleDateString()
  }

  return (
    <motion.div
      className={`card group hover:scale-105 transition-all duration-300 ${getStatusColor(animation.status)}`}
      whileHover={{ y: -5 }}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center space-x-2">
          {getStatusIcon(animation.status)}
          <span className={`text-sm font-medium px-2 py-1 rounded-full ${
            animation.status === 'completed' ? 'text-neon-green bg-neon-green/20' :
            animation.status === 'failed' ? 'text-red-500 bg-red-500/20' :
            animation.status === 'processing' ? 'text-neon-cyan bg-neon-cyan/20' :
            'text-neon-orange bg-neon-orange/20'
          }`}>
            {getStatusText(animation.status)}
          </span>
        </div>
        <span className="text-xs text-text-muted">
          {formatTimestamp(animation.timestamp)}
        </span>
      </div>

      {/* Content */}
      <div className="space-y-3">
        <h3 className="font-medium text-text-primary line-clamp-2">
          {animation.prompt}
        </h3>
        
        <div className="flex items-center justify-between text-sm text-text-secondary">
          <span>Quality: {animation.quality.replace('_', ' ')}</span>
          <span>Duration: {animation.duration}s</span>
        </div>

        {/* Preview Placeholder */}
        <div className="w-full h-32 bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-lg flex items-center justify-center border border-bg-border">
          <div className="text-center">
            <Eye className="w-8 h-8 text-neon-green mx-auto mb-2 opacity-60" />
            <p className="text-xs text-text-secondary">Animation Preview</p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-between pt-2">
          {animation.status === 'completed' ? (
            <button
              onClick={onDownload}
              className="btn-primary py-2 px-4 text-sm flex items-center space-x-2"
            >
              <Download className="w-4 h-4" />
              <span>Download</span>
            </button>
          ) : animation.status === 'failed' ? (
            <div className="text-sm text-red-500 bg-red-500/10 p-2 rounded-lg flex-1 text-center">
              {animation.error || 'Generation failed'}
            </div>
          ) : (
            <div className="text-sm text-text-secondary bg-bg-secondary p-2 rounded-lg flex-1 text-center">
              {animation.status === 'processing' ? 'Generating...' : 'In queue...'}
            </div>
          )}
        </div>
      </div>

      {/* Hover Effect */}
      <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-green/5 to-neon-cyan/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
    </motion.div>
  )
}

export default AnimationCard
