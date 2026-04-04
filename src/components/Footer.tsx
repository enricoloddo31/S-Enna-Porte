export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-black text-gray-400 py-10 text-center text-[15px] border-t border-white/5">
      <div className="container mx-auto max-w-[1180px] px-4">
        <p className="mb-2">
          © {currentYear} <span className="text-neon-green font-bold">S'Enna Porte</span> - Chiusure civili e industriali
        </p>
        <p className="text-sm opacity-70">
          Via Lama 30, 09041 Dolianova (CA) | <a href="mailto:info@sennaporte.it" className="hover:text-neon-green transition-colors">info@sennaporte.it</a>
        </p>
      </div>
    </footer>
  );
}
