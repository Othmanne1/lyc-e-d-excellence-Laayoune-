import { motion } from 'framer-motion'

export default function About(){
  return (
    <section id="about" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div initial={{opacity:0,y:20}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="glass p-8 rounded-2xl">
          <h2 className="text-2xl font-bold">À propos</h2>
          <p className="mt-4 text-gray-700">Excellence académique · Innovation · Sciences avancées · Préparation CPGE · Vision internationale · Méthodes pédagogiques modernes · Formation d’élite marocaine</p>
        </motion.div>
      </div>
    </section>
  )
}
