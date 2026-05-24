import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="hero" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <video autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover opacity-60">
        <source src="/hero.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-white/60" />
      <div className="relative z-20 max-w-5xl text-center px-6">
        <motion.h1 initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.1}} className="text-4xl md:text-6xl font-extrabold leading-tight text-gray-900">Lycée Mohammed VI d’Excellence – Laâyoune</motion.h1>
        <motion.p initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.3}} className="mt-4 text-lg md:text-2xl text-gray-700">Former les leaders et innovateurs de demain.</motion.p>
        <motion.div initial={{y:20,opacity:0}} animate={{y:0,opacity:1}} transition={{delay:0.5}} className="mt-8 flex gap-4 justify-center">
          <a href="#about" className="px-6 py-3 rounded-md glass font-medium">Découvrir</a>
          <a href="#contact" className="px-6 py-3 rounded-md bg-gold text-white font-medium">Réserver une visite</a>
          <a href="#admission" className="px-6 py-3 rounded-md border border-gray-200">Candidater</a>
        </motion.div>
      </div>
    </section>
  )
}
