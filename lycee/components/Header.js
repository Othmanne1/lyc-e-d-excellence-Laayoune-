import { useState, useRef, useEffect } from 'react'
import AdminModal from './AdminModal'
import { useRouter } from 'next/router'

export default function Header(){
  const [count, setCount] = useState(0)
  const [showModal, setShowModal] = useState(false)
  const timer = useRef(null)
  const router = useRouter()

  useEffect(()=>{
    if(count >=5) setShowModal(true)
  },[count])

  const handleLogoClick = ()=>{
    setCount(c=>c+1)
    clearTimeout(timer.current)
    timer.current = setTimeout(()=> setCount(0), 800)
  }

  return (
    <header className="fixed top-6 left-0 right-0 z-40 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-between glass p-3 rounded-lg">
        <div className="flex items-center gap-4">
          <div onClick={handleLogoClick} className="select-none cursor-pointer">
            <div className="text-lg font-semibold text-gray-900">Lycée Mohammed VI d’Excellence</div>
            <div className="text-xs text-gray-600">Laâyoune</div>
          </div>
        </div>
        <nav className="hidden md:flex gap-6 text-sm text-gray-700">
          <a href="#about">À propos</a>
          <a href="#programs">Programmes</a>
          <a href="#admission">Admission</a>
          <a href="#contact">Contact</a>
        </nav>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 rounded-md bg-gold text-white font-medium shadow">Candidater</button>
        </div>
      </div>
      {showModal && <AdminModal onClose={()=> setShowModal(false)} />}
    </header>
  )
}
