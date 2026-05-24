import { useState } from 'react'
import { useRouter } from 'next/router'

export default function AdminModal({ onClose }){
  const [code, setCode] = useState('')
  const [error, setError] = useState('')
  const router = useRouter()

  const submit = (e)=>{
    e.preventDefault()
    if(code.trim().toUpperCase() === 'SITEWEB'){
      router.push('/admin-dashboard')
    }else{
      setError('Code invalide')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative glass p-6 rounded-2xl w-full max-w-sm">
        <h3 className="text-lg font-semibold">Accès Administrateur</h3>
        <p className="text-sm text-gray-600">Entrez le code secret pour accéder au panneau.</p>
        <form onSubmit={submit} className="mt-4">
          <input value={code} onChange={(e)=> setCode(e.target.value)} placeholder="Code d'accès" className="w-full p-3 rounded-md border border-gray-200" />
          {error && <div className="text-sm text-red-500 mt-2">{error}</div>}
          <div className="mt-4 flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2">Annuler</button>
            <button type="submit" className="px-4 py-2 bg-gold text-white rounded-md">Valider</button>
          </div>
        </form>
      </div>
    </div>
  )
}
