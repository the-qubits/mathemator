import React, { createContext, useContext, useReducer, ReactNode } from 'react'
import axios from 'axios'

// Types
export interface Animation {
  id: string
  prompt: string
  processed_prompt?: string
  quality: string
  duration: number
  status: 'queued' | 'processing' | 'completed' | 'failed'
  timestamp: string
  completed_at?: string
  failed_at?: string
  error?: string
  file_path?: string
}

interface AnimationState {
  animations: Animation[]
  currentAnimation: Animation | null
  loading: boolean
  error: string | null
}

type AnimationAction =
  | { type: 'SET_LOADING'; payload: boolean }
  | { type: 'SET_ERROR'; payload: string | null }
  | { type: 'ADD_ANIMATION'; payload: Animation }
  | { type: 'UPDATE_ANIMATION'; payload: { id: string; updates: Partial<Animation> } }
  | { type: 'SET_CURRENT_ANIMATION'; payload: Animation | null }
  | { type: 'SET_ANIMATIONS'; payload: Animation[] }
  | { type: 'CLEAR_ERROR' }

// Initial state
const initialState: AnimationState = {
  animations: [],
  currentAnimation: null,
  loading: false,
  error: null,
}

// Reducer
function animationReducer(state: AnimationState, action: AnimationAction): AnimationState {
  switch (action.type) {
    case 'SET_LOADING':
      return { ...state, loading: action.payload }
    case 'SET_ERROR':
      return { ...state, error: action.payload }
    case 'ADD_ANIMATION':
      return { 
        ...state, 
        animations: [action.payload, ...state.animations],
        currentAnimation: action.payload
      }
    case 'UPDATE_ANIMATION':
      return {
        ...state,
        animations: state.animations.map(anim =>
          anim.id === action.payload.id
            ? { ...anim, ...action.payload.updates }
            : anim
        ),
        currentAnimation: state.currentAnimation?.id === action.payload.id
          ? { ...state.currentAnimation, ...action.payload.updates }
          : state.currentAnimation
      }
    case 'SET_CURRENT_ANIMATION':
      return { ...state, currentAnimation: action.payload }
    case 'SET_ANIMATIONS':
      return { ...state, animations: action.payload }
    case 'CLEAR_ERROR':
      return { ...state, error: null }
    default:
      return state
  }
}

// Context
interface AnimationContextType {
  state: AnimationState
  generateAnimation: (prompt: string, quality: string, duration: number) => Promise<void>
  updateAnimation: (id: string, updates: Partial<Animation>) => void
  setCurrentAnimation: (animation: Animation | null) => void
  clearError: () => void
  downloadAnimation: (id: string) => Promise<void>
}

const AnimationContext = createContext<AnimationContextType | undefined>(undefined)

// Provider component
export const AnimationProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(animationReducer, initialState)

  const generateAnimation = async (prompt: string, quality: string, duration: number) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true })
      dispatch({ type: 'SET_ERROR', payload: null })

      const response = await axios.post('http://localhost:5000/api/generate', {
        prompt,
        quality,
        duration
      })

      const animation: Animation = {
        id: response.data.animation_id,
        prompt,
        quality,
        duration,
        status: 'queued',
        timestamp: new Date().toISOString()
      }

      dispatch({ type: 'ADD_ANIMATION', payload: animation })
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to generate animation'
      dispatch({ type: 'SET_ERROR', payload: errorMessage })
    } finally {
      dispatch({ type: 'SET_LOADING', payload: false })
    }
  }

  const updateAnimation = (id: string, updates: Partial<Animation>) => {
    dispatch({ type: 'UPDATE_ANIMATION', payload: { id, updates } })
  }

  const setCurrentAnimation = (animation: Animation | null) => {
    dispatch({ type: 'SET_CURRENT_ANIMATION', payload: animation })
  }

  const clearError = () => {
    dispatch({ type: 'CLEAR_ERROR' })
  }

  const downloadAnimation = async (id: string) => {
    try {
      const animation = state.animations.find(anim => anim.id === id)
      if (!animation || animation.status !== 'completed') {
        throw new Error('Animation not ready for download')
      }

      const response = await axios.get(`http://localhost:5000/api/download/${id}`, {
        responseType: 'blob'
      })

      // Create download link
      const url = window.URL.createObjectURL(new Blob([response.data]))
      const link = document.createElement('a')
      link.href = url
      link.setAttribute('download', `animation_${id}.mp4`)
      document.body.appendChild(link)
      link.click()
      link.remove()
      window.URL.revokeObjectURL(url)
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'Failed to download animation'
      dispatch({ type: 'SET_ERROR', payload: errorMessage })
    }
  }

  const value: AnimationContextType = {
    state,
    generateAnimation,
    updateAnimation,
    setCurrentAnimation,
    clearError,
    downloadAnimation
  }

  return (
    <AnimationContext.Provider value={value}>
      {children}
    </AnimationContext.Provider>
  )
}

// Hook
export const useAnimation = (): AnimationContextType => {
  const context = useContext(AnimationContext)
  if (context === undefined) {
    throw new Error('useAnimation must be used within an AnimationProvider')
  }
  return context
}
