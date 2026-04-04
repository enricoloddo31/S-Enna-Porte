export default function Hero() {
  return (
    <section
      id="home"
      className="min-h-[88vh] flex items-center text-white relative"
      style={{
        background: 'linear-gradient(rgba(0,0,0,0.58), rgba(0,0,0,0.58)), url(./images/web1.jpg) center/cover no-repeat'
      }}
    >
      <div className="container mx-auto max-w-[1180px] px-4">
        <div className="max-w-[720px] py-20">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-4">
            Chiusure civili e industriali su misura
          </h1>
          <p className="text-lg mb-7 text-gray-100">
            S'Enna Porte si occupa di vendita e installazione di portoni sezionali e serrande per abitazioni,
            attività commerciali e strutture industriali. Soluzioni affidabili, funzionali e curate nei dettagli.
          </p>

          <div className="flex gap-3.5 flex-wrap mb-6">
            <a
              href="#prodotti"
              className="px-6 py-3.5 rounded-lg font-bold bg-neon-green text-black hover:bg-neon-green/90 transition-colors"
            >
              Le nostre soluzioni
            </a>
            <a
              href="#contatti"
              className="px-6 py-3.5 rounded-lg font-bold border-2 border-neon-green text-neon-green hover:bg-neon-green hover:text-black transition-colors"
            >
              Richiedi un preventivo
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
