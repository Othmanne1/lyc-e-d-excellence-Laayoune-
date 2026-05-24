export default function Contact(){
  return (
    <section id="contact" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Réservation & Contact</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <form className="glass p-6 rounded-xl">
            <label className="block">Nom</label>
            <input className="w-full p-2 rounded mt-2 border" />
            <label className="block mt-4">Email</label>
            <input className="w-full p-2 rounded mt-2 border" />
            <label className="block mt-4">Message</label>
            <textarea className="w-full p-2 rounded mt-2 border" />
            <div className="mt-4">
              <button type="button" className="px-4 py-2 bg-gold text-white rounded-md">Envoyer</button>
            </div>
          </form>
          <div className="glass p-6 rounded-xl">
            <h4 className="font-medium">Informations</h4>
            <p className="mt-2 text-gray-600">Foum El Oued, Laâyoune, Maroc</p>
            <p className="mt-1">Tél: +212 524 321 100</p>
            <p className="mt-1">Email: info@lm6e.ma</p>
            <div className="mt-4">Carte interactive placeholder (Google Maps)</div>
          </div>
        </div>
      </div>
    </section>
  )
}
