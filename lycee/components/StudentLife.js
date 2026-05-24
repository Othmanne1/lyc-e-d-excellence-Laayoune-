export default function StudentLife(){
  return (
    <section id="student-life" className="py-20 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold mb-6">Vie Étudiante</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="glass p-5 rounded-xl">
            <h4 className="font-medium">Clubs & Robotique</h4>
          </div>
          <div className="glass p-5 rounded-xl">
            <h4 className="font-medium">Sports & Événements</h4>
          </div>
          <div className="glass p-5 rounded-xl">
            <h4 className="font-medium">Activités culturelles</h4>
          </div>
        </div>
      </div>
    </section>
  )
}
