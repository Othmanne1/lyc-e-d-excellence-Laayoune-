import dynamic from 'next/dynamic'
import { useState } from 'react'

const Lightbox = dynamic(()=> import('yet-another-react-lightbox').then(m=>m.default).catch(()=> null), { ssr:false })

export default function Gallery(){
  const [open, setOpen] = useState(false)
  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Galerie</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(n=> (
            <div key={n} className="overflow-hidden rounded-lg">
              <img src={`/gallery/${n}.jpg`} alt={`photo ${n}`} className="w-full h-48 object-cover transform hover:scale-105 transition" onClick={()=> setOpen(true)} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
