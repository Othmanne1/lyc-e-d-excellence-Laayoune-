import { useEffect, useState } from 'react'

function Counter({label, value}){
  const [n,setN] = useState(0)
  useEffect(()=>{
    let start = 0
    const dur = 1200
    const step = Math.ceil(value / (dur / 16))
    const t = setInterval(()=>{
      start += step
      if(start >= value){ setN(value); clearInterval(t) }
      else setN(start)
    },16)
    return ()=> clearInterval(t)
  },[value])
  return (
    <div className="p-6 glass rounded-xl text-center">
      <div className="text-3xl font-bold">{n}</div>
      <div className="mt-2 text-sm text-gray-600">{label}</div>
    </div>
  )
}

export default function Stats(){
  return (
    <section id="stats" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Statistiques</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <Counter label="Taux de réussite (%)" value={98} />
          <Counter label="Nombre d'élèves" value={540} />
          <Counter label="Partenariats" value={12} />
          <Counter label="Réalisations" value={230} />
        </div>
      </div>
    </section>
  )
}
