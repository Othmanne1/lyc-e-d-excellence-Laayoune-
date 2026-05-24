import { motion } from 'framer-motion'

const items = ['Salles intelligentes','Laboratoires modernes','Bibliothèque','Amphithéâtre','Installations sportives','Internat','Éco-campus','Vie étudiante']

export default function Campus(){
  return (
    <section id="campus" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Campus</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {items.map((it,idx)=> (
            <motion.div key={it} initial={{opacity:0,y:12}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay: idx*0.05}} className="glass p-5 rounded-xl">
              <h4 className="font-medium">{it}</h4>
              <p className="text-sm text-gray-600 mt-2">Description rapide de {it} et comment cela sert nos élèves.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
