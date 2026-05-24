import { useState } from 'react'

export default function Admission(){
  const [open, setOpen] = useState(false)
  return (
    <section id="admission" className="py-20">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Admission</h3>
        <div className="glass p-6 rounded-xl">
          <h4 className="font-medium">Procédure d'admission</h4>
          <ul className="mt-4 list-disc pl-6 text-gray-700">
            <li>Conditions d'accès et concours d'entrée.</li>
            <li>Inscription en ligne via le formulaire.</li>
            <li>FAQ animée disponible.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}
