export default function Footer() {
  return (
    <footer className="bg-slate-900 border-t border-slate-800 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-1 mb-1">
            <span className="text-blue-400 font-bold text-lg tracking-tight">Local</span>
            <span className="text-white font-bold text-lg tracking-tight">lyft</span>
          </div>
          <p className="text-slate-400 text-sm">Websites &amp; digital marketing for small businesses.</p>
        </div>
        <div className="flex gap-8 text-sm text-slate-400">
          <a href="#services" className="hover:text-blue-400 transition-colors">Services</a>
          <a href="/portfolio" className="hover:text-blue-400 transition-colors">Portfolio</a>
          <a href="#about" className="hover:text-blue-400 transition-colors">About</a>
          <a href="#contact" className="hover:text-blue-400 transition-colors">Contact</a>
        </div>
        <p className="text-slate-600 text-sm">&copy; {new Date().getFullYear()} Locallyft. All rights reserved.</p>
      </div>
    </footer>
  );
}
