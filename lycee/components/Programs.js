import { motion } from 'framer-motion'

const programs = [
  {title:'Sciences Mathématiques'},
  {title:'Sciences Physiques'},
  {title:'Innovation & Technologie'},
  {title:'Langues'},
  {title:'Leadership'}
]

export default function Programs(){
  return (
    <section id="programs" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Programmes</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {programs.map((p,i)=> (
            <motion.div key={p.title} whileHover={{scale:1.03}} className="p-6 rounded-2xl glass">
              <h4 className="font-bold">{p.title}</h4>
              <p className="mt-3 text-gray-600">Programme d'excellence avec orientation pratique et recherche.</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
