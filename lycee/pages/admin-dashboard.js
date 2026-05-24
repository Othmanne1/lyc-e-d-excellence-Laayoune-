import Head from 'next/head'
import { useEffect } from 'react'

export default function AdminDashboard(){
  useEffect(()=>{
    // basic auth guard: in a real app use secure auth
  },[])

  return (
    <div className="min-h-screen bg-sand p-8">
      <Head><title>Admin Dashboard — LM6E</title></Head>
      <div className="max-w-7xl mx-auto">
        <header className="flex items-center justify-between">
          <h1 className="text-2xl font-bold">Admin Dashboard</h1>
          <div className="text-sm text-gray-600">Utilisateur: Admin</div>
        </header>

        <section className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-6 rounded-xl">Statistiques interactives (placeholder)</div>
          <div className="glass p-6 rounded-xl">Gestion de la galerie (drag & drop) (placeholder)</div>
          <div className="glass p-6 rounded-xl">Messages & réservations (placeholder)</div>
        </section>

        <section className="mt-8 glass p-6 rounded-xl">
          <h3 className="font-semibold">Éditeur de contenu</h3>
          <p className="mt-3 text-gray-600">Modifier textes, images et sections depuis ici.</p>
        </section>
      </div>
    </div>
  )
}
