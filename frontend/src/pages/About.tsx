// import React from 'react'
// import { motion } from 'framer-motion'
// import { Sparkles, Heart, Coffee, Github, Twitter, Mail, Users, Code, Zap, Eye } from 'lucide-react'

// const About: React.FC = () => {
//   const features = [
//     {
//       icon: Code,
//       title: 'Manim Integration',
//       description: 'Built on the powerful Manim library for professional mathematical animations'
//     },
//     {
//       icon: Zap,
//       title: 'AI-Powered',
//       description: 'Advanced AI understands your creative vision and translates it into code'
//     },
//     {
//       icon: Eye,
//       title: 'Real-time Generation',
//       description: 'Watch your animations come to life as they\'re being created'
//     }
//   ]

//   const team = [
//     {
//       name: 'AI Team',
//       role: 'Machine Learning & NLP',
//       description: 'Building intelligent systems that understand human creativity'
//     },
//     {
//       name: 'Animation Team',
//       role: 'Manim & Graphics',
//       description: 'Creating stunning visual experiences with mathematical precision'
//     },
//     {
//       name: 'Frontend Team',
//       role: 'UI/UX & Web Development',
//       description: 'Crafting beautiful, intuitive interfaces for the modern web'
//     }
//   ]

//   const technologies = [
//     'Python', 'React', 'TypeScript', 'Tailwind CSS', 'Framer Motion',
//     'Flask', 'Socket.IO', 'OpenAI API', 'Manim', 'Docker'
//   ]

//   return (
//     <div className="min-h-screen py-20">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Header */}
//         <motion.div
//           className="text-center mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//         >
//           <h1 className="text-5xl md:text-6xl font-bold mb-6">
//             About <span className="neon-text">Mathemator</span>
//           </h1>
         
//         </motion.div>

//         {/* Mission Section */}
//         <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="card text-center py-16">
//             <Sparkles className="w-16 h-16 text-neon-green mx-auto mb-6" />
//             <h2 className="text-3xl font-bold mb-4">Our Mission</h2>
//             <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
//               Manim Animations now made easy, AI-powered platform 
//               that transforms complex concepts into stunning, educational animations. We believe that 
//               everyone should be able to create beautiful mathematical content without needing to learn 
//               python and write hundreds of lines of code.
//             </p>
//           </div>
//         </motion.section>

//         {/* Features Grid */}
//         <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-3xl font-bold text-center mb-12">
//             What Makes Us <span className="neon-text">Special</span>
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {features.map((feature, index) => (
//               <motion.div
//                 key={feature.title}
//                 className="card text-center group hover:scale-105 transition-transform duration-300"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <div className="w-16 h-16 bg-gradient-to-br from-neon-green to-neon-cyan rounded-xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
//                   <feature.icon className="w-8 h-8 text-bg-primary" />
//                 </div>
//                 <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
//                 <p className="text-text-secondary leading-relaxed">{feature.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section>

//         {/* Team Section */}
//         {/* <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Meet Our <span className="neon-text">Team</span>
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             {team.map((member, index) => (
//               <motion.div
//                 key={member.name}
//                 className="card text-center group hover:scale-105 transition-transform duration-300"
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 transition={{ duration: 0.6, delay: index * 0.1 }}
//                 viewport={{ once: true }}
//               >
//                 <div className="w-20 h-20 bg-gradient-to-br from-neon-pink to-neon-purple rounded-full flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform duration-300">
//                   <Users className="w-10 h-10 text-bg-primary" />
//                 </div>
//                 <h3 className="text-xl font-semibold mb-2">{member.name}</h3>
//                 <p className="text-neon-green font-medium mb-3">{member.role}</p>
//                 <p className="text-text-secondary leading-relaxed">{member.description}</p>
//               </motion.div>
//             ))}
//           </div>
//         </motion.section> */}

//         {/* Technology Stack */}
//         <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Built with <span className="neon-text">Modern Tech</span>
//           </h2>
//           <div className="card">
//             <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
//               {technologies.map((tech, index) => (
//                 <motion.div
//                   key={tech}
//                   className="bg-bg-secondary border border-bg-border rounded-lg px-4 py-3 text-center hover:border-neon-green/30 transition-colors duration-200"
//                   initial={{ opacity: 0, scale: 0.8 }}
//                   whileInView={{ opacity: 1, scale: 1 }}
//                   transition={{ duration: 0.5, delay: index * 0.1 }}
//                   viewport={{ once: true }}
//                 >
//                   <span className="text-text-primary font-medium">{tech}</span>
//                 </motion.div>
//               ))}
//             </div>
//           </div>
//         </motion.section>

//         {/* Open Source Section
//         <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="card text-center py-16">
//             <Github className="w-16 h-16 text-neon-green mx-auto mb-6" />
//             <h2 className="text-3xl font-bold mb-4">Open Source</h2>
//             <p className="text-lg text-text-secondary max-w-2xl mx-auto mb-8 leading-relaxed">
//               Mathemator is built with love for the open-source community. We believe in transparency, 
//               collaboration, and giving back to the community that makes projects like this possible.
//             </p>
//             <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
//               <a
//                 href="https://github.com/your-username/mathemator"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="btn-primary"
//               >
//                 <Github className="w-5 h-5 mr-2" />
//                 View on GitHub
//               </a>
//               <a
//                 href="https://github.com/your-username/mathemator/issues"
//                 target="_blank"
//                 rel="noopener noreferrer"
//                 className="btn-secondary"
//               >
//                 Report Issues
//               </a>
//             </div>
//           </div>
//         </motion.section> */}

//         {/* Contact Section */}
//         <motion.section
//           className="mb-20"
//           initial={{ opacity: 0, y: 30 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <h2 className="text-3xl font-bold text-center mb-12">
//             Get in <span className="neon-text">Touch</span>
//           </h2>
//           <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//             <div className="card text-center">
//               <Mail className="w-12 h-12 text-neon-cyan mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">Email</h3>
//               <p className="text-text-secondary mb-3">Have questions or suggestions?</p>
//               <a href="mailto:hello@mathemator.com" className="text-neon-cyan hover:text-neon-green transition-colors duration-200">
//                 hello@mathemator.com
//               </a>
//             </div>
            
//             <div className="card text-center">
//               <Twitter className="w-12 h-12 text-neon-pink mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">Twitter</h3>
//               <p className="text-text-secondary mb-3">Follow us for updates</p>
//               <a href="https://twitter.com/mathemator" target="_blank" rel="noopener noreferrer" className="text-neon-pink hover:text-neon-green transition-colors duration-200">
//                 @mathemator
//               </a>
//             </div>
            
//             <div className="card text-center">
//               <Github className="w-12 h-12 text-neon-green mx-auto mb-4" />
//               <h3 className="text-lg font-semibold mb-2">GitHub</h3>
//               <p className="text-text-secondary mb-3">Contribute to the project</p>
//               <a href="https://github.com/your-username/mathemator" target="_blank" rel="noopener noreferrer" className="text-neon-green hover:text-neon-cyan transition-colors duration-200">
//                 github.com/mathemator
//               </a>
//             </div>
//           </div>
//         </motion.section>

//         {/* Footer Message */}
//         <motion.div
//           className="text-center"
//           initial={{ opacity: 0 }}
//           whileInView={{ opacity: 1 }}
//           transition={{ duration: 0.8 }}
//           viewport={{ once: true }}
//         >
//           <div className="card py-12">
//             <div className="flex items-center justify-center space-x-2 mb-4">
//               <span className="text-text-secondary">Made with</span>
//               <Heart className="w-5 h-5 text-red-500 animate-pulse" />
//               <span className="text-text-secondary">and</span>
//               <span className="text-text-secondary">by Qubits</span>
//             </div>
            
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   )
// }

// export default About
