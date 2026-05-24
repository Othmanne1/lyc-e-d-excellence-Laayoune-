export default function Footer(){
  return (
    <footer className="py-10">
      <div className="max-w-6xl mx-auto px-6 text-gray-700">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div>
            <div className="font-semibold">Lycée Mohammed VI d’Excellence – Laâyoune</div>
            <div className="text-sm">Foum El Oued, Laâyoune · +212 524 321 100 · info@lm6e.ma</div>
          </div>
          <div className="text-sm">© {new Date().getFullYear()} LM6E. Tous droits réservés.</div>
        </div>
      </div>
    </footer>
  )
}
