export default function About() {
  return (
    <section id="chi-siamo" className="py-22 bg-dark-bg text-white">
      <div className="container mx-auto max-w-[1180px] px-4">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          <div>
            <h2 className="text-4xl font-bold mb-4 text-white">
              Esperienza, <span className="text-neon-green">affidabilità</span> e attenzione al cliente
            </h2>
            <p className="mb-4 text-gray-400 text-[17px]">
              S'Enna Porte offre soluzioni per chiusure civili e industriali, con particolare attenzione alla qualità,
              alla durata dei materiali e alla funzionalità di ogni installazione.
            </p>
            <p className="mb-4 text-gray-400 text-[17px]">
              Lavoriamo per privati, negozi, attività commerciali e aziende, proponendo portoni sezionali e serrande
              adatti a diverse esigenze di spazio, sicurezza e praticità.
            </p>
            <p className="text-gray-400 text-[17px]">
              Seguiamo ogni fase con serietà: dalla valutazione iniziale alla scelta della soluzione più adatta,
              fino all'installazione finale.
            </p>
          </div>
          <div>
            <img
              src="./images/af motors Cagliari -Sestu.jpeg"
              alt="Installazione chiusura industriale S'Enna Porte"
              className="rounded-2xl object-cover w-full h-full"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
