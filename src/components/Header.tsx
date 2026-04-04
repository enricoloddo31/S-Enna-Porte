export default function Header() {
  return (
    <header className="sticky top-0 z-50 bg-dark-bg/95 border-b border-white/10 backdrop-blur-sm">
      <div className="container mx-auto max-w-[1180px] px-4">
        <div className="flex justify-between items-center py-4 gap-5">
          <a href="#home" className="group flex flex-col items-start transition-all">
            <span 
              className="text-2xl md:text-3xl font-black text-white tracking-wider"
              style={{
                WebkitTextStroke: '1px #39FF14',
                textShadow: '0 0 10px rgba(57,255,20,0.3)'
              }}
            >
              S'<span className="text-neon-green" style={{ WebkitTextStroke: '1px white' }}>Enna</span> Porte
            </span>
            <span className="text-[10px] md:text-xs font-bold text-gray-400 uppercase tracking-[0.2em] mt-0.5 group-hover:text-neon-green transition-colors">
              chiusure civili e industriali
            </span>
          </a>

          <a
            href="#contatti"
            className="px-6 py-3.5 rounded-lg font-bold bg-neon-green text-black hover:bg-neon-green/90 transition-colors"
          >
            Richiedi preventivo
          </a>
        </div>
      </div>
    </header>
  );
}
