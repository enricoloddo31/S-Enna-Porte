export default function Services() {
  const services = [
    {
      title: 'Portoni sezionali',
      description: 'Ideali per garage, abitazioni, magazzini e ambienti industriali. I portoni sezionali garantiscono praticità di apertura, ottimizzazione degli spazi e un risultato estetico moderno e pulito.',
      image: './images/web1.jpg'
    },
    {
      title: 'Serrande civili e industriali',
      description: 'Soluzioni affidabili per negozi, capannoni, depositi e attività produttive. Studiate per offrire sicurezza, robustezza e funzionalità in diversi contesti di utilizzo.',
      image: './images/ANTRACITE.JPEG'
    }
  ];

  return (
    <section id="prodotti" className="py-22 bg-dark-bg text-white">
      <div className="container mx-auto max-w-[1180px] px-4">
        <h2 className="text-center mb-4 text-4xl font-bold text-white">
          Le nostre <span className="text-neon-green">soluzioni</span>
        </h2>
        <p className="text-center max-w-[760px] mx-auto mb-12 text-gray-400 text-[17px]">
          Forniamo chiusure per contesti residenziali, commerciali e industriali, con soluzioni pensate per unire
          estetica, praticità e resistenza nel tempo.
        </p>

        <div className="grid md:grid-cols-2 gap-7">
          {services.map((service, index) => (
            <article key={index} className="bg-dark-card rounded-2xl overflow-hidden shadow-lg border border-white/10 hover:border-neon-green/50 transition-all">
              <div className="h-[300px]">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover opacity-80 hover:opacity-100 transition-opacity"
                />
              </div>
              <div className="p-7">
                <h3 className="text-2xl font-bold mb-3 text-neon-green">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
