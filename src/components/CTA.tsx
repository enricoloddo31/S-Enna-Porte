export default function CTA() {
  return (
    <section className="py-22 bg-gradient-to-br from-black to-dark-bg text-white text-center border-y border-white/5">
      <div className="container mx-auto max-w-[1180px] px-4">
        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3.5">
          Hai bisogno di una <span className="text-neon-green">chiusura civile o industriale?</span>
        </h2>
        <p className="max-w-[760px] mx-auto mb-7 text-gray-400 text-lg">
          Contattaci per ricevere informazioni, una consulenza o un preventivo per portoni sezionali e serrande.
        </p>
        <div className="flex justify-center gap-3.5 flex-wrap">
          <a
            href="#contatti"
            className="px-8 py-4 rounded-lg font-bold bg-neon-green text-black hover:bg-neon-green/90 hover:shadow-[0_0_20px_rgba(57,255,20,0.3)] transition-all text-lg"
          >
            Richiedi un preventivo gratuito
          </a>
        </div>
      </div>
    </section>
  );
}
