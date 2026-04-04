export default function Contact() {
  return (
    <section id="contatti" className="py-22 bg-dark-bg text-white">
      <div className="container mx-auto max-w-[1180px] px-4">
        <h2 className="text-center mb-4 text-4xl font-bold text-white">
          <span className="text-neon-green">Contatti</span>
        </h2>
        <p className="text-center max-w-[760px] mx-auto mb-12 text-gray-400 text-[17px]">
          Siamo a disposizione per informazioni, sopralluoghi e preventivi.
        </p>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          <div className="bg-dark-card border border-white/10 rounded-2xl p-8 shadow-xl">
            <h3 className="text-3xl font-bold mb-4 text-white">S'Enna Porte</h3>
            <p className="mb-3.5 text-gray-400 text-[17px]">
              <strong className="text-white">Indirizzo:</strong> Via Lama 30, 09041 Dolianova (CA)
            </p>
            <p className="mb-3.5 text-gray-400 text-[17px]">
              <strong className="text-white">Telefono 1:</strong>{' '}
              <a href="tel:+393485188461" className="hover:text-neon-green transition-colors text-neon-green font-semibold">
                +39 348 518 8461
              </a>
            </p>
            <p className="mb-3.5 text-gray-400 text-[17px]">
              <strong className="text-white">Telefono 2:</strong>{' '}
              <a href="tel:+393896379304" className="hover:text-neon-green transition-colors text-neon-green font-semibold">
                +39 389 637 9304
              </a>
            </p>
            <p className="mb-3.5 text-gray-400 text-[17px]">
              <strong className="text-white">Email:</strong>{' '}
              <a href="mailto:info@sennaporte.it" className="hover:text-neon-green transition-colors text-neon-green font-semibold">
                info@sennaporte.it
              </a>
            </p>
            <div className="flex flex-wrap gap-3 mt-6">
              <a
                href="tel:+393485188461"
                className="px-6 py-3.5 rounded-lg font-bold bg-white text-black hover:bg-gray-200 transition-colors"
              >
                Chiama ora
              </a>
              <a
                href="mailto:info@sennaporte.it"
                className="px-6 py-3.5 rounded-lg font-bold bg-neon-green text-black hover:bg-neon-green/90 transition-colors shadow-[0_0_15px_rgba(57,255,20,0.2)]"
              >
                Richiedi preventivo
              </a>
            </div>
          </div>

          <div className="min-h-full border border-white/10 rounded-2xl overflow-hidden">
            <img
              src="./images/Noragugume.jpeg"
              alt="Installazione realizzata da S'Enna Porte"
              className="rounded-2xl object-cover w-full h-full opacity-80"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
