// import React, { useState } from 'react'
// import { motion } from 'framer-motion'
// import { Search, Filter, Grid, List, Play, Download, Eye } from 'lucide-react'
// import { useAnimation } from '../contexts/AnimationContext'

// const Gallery: React.FC = () => {
//   const { state } = useAnimation()
//   const [searchTerm, setSearchTerm] = useState('')
//   const [filterStatus, setFilterStatus] = useState('all')
//   const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
//   const [sortBy, setSortBy] = useState<'newest' | 'oldest'>('newest')

//   const filteredAnimations = state.animations
//     .filter(animation => {
//       const matchesSearch = animation.prompt.toLowerCase().includes(searchTerm.toLowerCase())
//       const matchesStatus = filterStatus === 'all' || animation.status === filterStatus
//       return matchesSearch && matchesStatus
//     })
//     .sort((a, b) => {
//       if (sortBy === 'newest') {
//         return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
//       } else {
//         return new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
//       }
//     })

//   const statusFilters = [
//     { value: 'all', label: 'All', count: state.animations.length },
//     { value: 'completed', label: 'Completed', count: state.animations.filter(a => a.status === 'completed').length },
//     { value: 'processing', label: 'Processing', count: state.animations.filter(a => a.status === 'processing').length },
//     { value: 'queued', label: 'Queued', count: state.animations.filter(a => a.status === 'queued').length },
//     { value: 'failed', label: 'Failed', count: state.animations.filter(a => a.status === 'failed').length }
//   ]

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           className="text-center mb-16"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             Animation <span className="neon-text">Gallery</span>
//           </h1>
//           <p className="text-xl text-text-secondary max-w-2xl mx-auto">
//             Explore and manage all your created animations in one beautiful gallery
//           </p>
//         </motion.div>

//         {/* Controls */}
//         <motion.div
//           className="mb-8 space-y-4"
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//         >
//           {/* Search and Filters */}
//           <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
//             {/* Search */}
//             <div className="relative flex-1 max-w-md">
//               <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-text-secondary" />
//               <input
//                 type="text"
//                 placeholder="Search animations..."
//                 value={searchTerm}
//                 onChange={(e) => setSearchTerm(e.target.value)}
//                 className="input-field w-full pl-10"
//               />
//             </div>

//             {/* View Mode Toggle */}
//             <div className="flex items-center space-x-2 bg-bg-secondary rounded-lg p-1 border border-bg-border">
//               <button
//                 onClick={() => setViewMode('grid')}
//                 className={`p-2 rounded-md transition-all duration-200 ${
//                   viewMode === 'grid'
//                     ? 'bg-neon-green text-bg-primary'
//                     : 'text-text-secondary hover:text-neon-green'
//                 }`}
//               >
//                 <Grid className="w-5 h-5" />
//               </button>
//               <button
//                 onClick={() => setViewMode('list')}
//                 className={`p-2 rounded-md transition-all duration-200 ${
//                   viewMode === 'list'
//                     ? 'bg-neon-green text-bg-primary'
//                     : 'text-text-secondary hover:text-neon-green'
//                 }`}
//               >
//                 <List className="w-5 h-5" />
//               </button>
//             </div>

//             {/* Sort */}
//             <select
//               value={sortBy}
//               onChange={(e) => setSortBy(e.target.value as 'newest' | 'oldest')}
//               className="input-field max-w-xs"
//             >
//               <option value="newest">Newest First</option>
//               <option value="oldest">Oldest First</option>
//             </select>
//           </div>

//           {/* Status Filters */}
//           <div className="flex flex-wrap gap-2">
//             {statusFilters.map((filter) => (
//               <button
//                 key={filter.value}
//                 onClick={() => setFilterStatus(filter.value)}
//                 className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
//                   filterStatus === filter.value
//                     ? 'bg-neon-green text-bg-primary'
//                     : 'bg-bg-secondary text-text-secondary hover:bg-bg-tertiary hover:text-text-primary'
//                 }`}
//               >
//                 {filter.label} ({filter.count})
//               </button>
//             ))}
//           </div>
//         </motion.div>

//         {/* Gallery Content */}
//         {filteredAnimations.length > 0 ? (
//           <motion.div
//             className={viewMode === 'grid' ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6' : 'space-y-4'}
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             {filteredAnimations.map((animation, index) => (
//               <motion.div
//                 key={animation.id}
//                 className={viewMode === 'grid' ? 'card group hover:scale-105' : 'card group'}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.5, delay: index * 0.1 }}
//                 whileHover={{ y: viewMode === 'grid' ? -5 : 0 }}
//               >
//                 {viewMode === 'grid' ? (
//                   <GridAnimationCard animation={animation} />
//                 ) : (
//                   <ListAnimationCard animation={animation} />
//                 )}
//               </motion.div>
//             ))}
//           </motion.div>
//         ) : (
//           <motion.div
//             className="text-center py-20"
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//           >
//             <Eye className="w-16 h-16 text-neon-green mx-auto mb-4 opacity-60" />
//             <h3 className="text-xl font-semibold text-text-primary mb-2">No animations found</h3>
//             <p className="text-text-secondary">
//               {searchTerm || filterStatus !== 'all'
//                 ? 'Try adjusting your search or filters'
//                 : 'Create your first animation to get started!'
//               }
//             </p>
//           </motion.div>
//         )}
//       </div>
//     </div>
//   )
// }

// // Grid View Animation Card
// const GridAnimationCard: React.FC<{ animation: any }> = ({ animation }) => (
//   <div className="space-y-4">
//     <div className="flex items-start justify-between">
//       <div className="flex items-center space-x-2">
//         <StatusBadge status={animation.status} />
//       </div>
//       <span className="text-xs text-text-muted">
//         {new Date(animation.timestamp).toLocaleDateString()}
//       </span>
//     </div>

//     <h3 className="font-medium text-text-primary line-clamp-2">
//       {animation.prompt}
//     </h3>

//     <div className="w-full h-32 bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-lg flex items-center justify-center border border-bg-border">
//       <Play className="w-8 h-8 text-neon-green opacity-60" />
//     </div>

//     <div className="flex items-center justify-between text-sm text-text-secondary">
//       <span>Quality: {animation.quality.replace('_', ' ')}</span>
//       <span>Duration: {animation.duration}s</span>
//     </div>
//   </div>
// )

// // List View Animation Card
// const ListAnimationCard: React.FC<{ animation: any }> = ({ animation }) => (
//   <div className="flex items-center space-x-4">
//     <div className="w-20 h-20 bg-gradient-to-br from-bg-secondary to-bg-tertiary rounded-lg flex items-center justify-center border border-bg-border flex-shrink-0">
//       <Play className="w-8 h-8 text-neon-green opacity-60" />
//     </div>

//     <div className="flex-1 min-w-0">
//       <div className="flex items-center space-x-2 mb-2">
//         <StatusBadge status={animation.status} />
//         <span className="text-xs text-text-muted">
//           {new Date(animation.timestamp).toLocaleDateString()}
//         </span>
//       </div>
      
//       <h3 className="font-medium text-text-primary mb-1 line-clamp-1">
//         {animation.prompt}
//       </h3>
      
//       <div className="flex items-center space-x-4 text-sm text-text-secondary">
//         <span>Quality: {animation.quality.replace('_', ' ')}</span>
//         <span>Duration: {animation.duration}s</span>
//       </div>
//     </div>

//     <div className="flex items-center space-x-2">
//       {animation.status === 'completed' && (
//         <button className="btn-primary py-2 px-3 text-sm">
//           <Download className="w-4 h-4" />
//         </button>
//       )}
//     </div>
//   </div>
// )

// // Status Badge Component
// const StatusBadge: React.FC<{ status: string }> = ({ status }) => {
//   const getStatusConfig = (status: string) => {
//     switch (status) {
//       case 'completed':
//         return { color: 'text-neon-green bg-neon-green/20', icon: '✓' }
//       case 'processing':
//         return { color: 'text-neon-cyan bg-neon-cyan/20', icon: '⟳' }
//       case 'queued':
//         return { color: 'text-neon-orange bg-neon-orange/20', icon: '⏳' }
//       case 'failed':
//         return { color: 'text-red-500 bg-red-500/20', icon: '✗' }
//       default:
//         return { color: 'text-text-secondary bg-bg-secondary', icon: '?' }
//     }
//   }

//   const config = getStatusConfig(status)
//   const label = status.charAt(0).toUpperCase() + status.slice(1)

//   return (
//     <span className={`text-xs font-medium px-2 py-1 rounded-full ${config.color}`}>
//       {config.icon} {label}
//     </span>
//   )
// }

// export default Gallery
