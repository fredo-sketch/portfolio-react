// Hapus import lucide-react di baris paling atas

export default function Footer() {
  return (
    <footer className="bg-black text-white border-t-4 border-black p-10 md:p-16 flex flex-col items-center text-center">
      
      <div className="border-4 border-neo-yellow p-4 mb-10 inline-block transform -rotate-1 hover:rotate-0 transition-transform cursor-pointer">
        <h2 id = "collaborate" className="text-neo-yellow text-3xl md:text-5xl font-bold uppercase tracking-widest">
          Let's Collaborate
        </h2>
      </div>

      <div className="flex gap-6 mb-12">
        {/* Kita pakai teks inisial ber-style tebal sebagai pengganti icon */}
        <a href="https://github.com/fredo-sketch" target="_blank" rel="noreferrer" className="bg-white text-black w-12 h-12 flex items-center justify-center text-lg font-bold rounded-full border-2 border-black hover:bg-neo-pink hover:-translate-y-1 transition-all">
          <img src="/github.png" alt="GitHub" className="w-6 h-6" />
        </a>
        <a href="https://www.linkedin.com/in/yeptafredo/" target="_blank" rel="noreferrer" className="bg-white text-black w-12 h-12 flex items-center justify-center text-lg font-bold rounded-full border-2 border-black hover:bg-neo-yellow hover:-translate-y-1 transition-all">
          <img src="/linkedin.png" alt="LinkedIn" className="w-6 h-6" />
        </a>
        <a href="https://www.instagram.com/yeptafj/" target="_blank" rel="noreferrer" className="bg-white text-black w-12 h-12 flex items-center justify-center text-lg font-bold rounded-full border-2 border-black hover:bg-neo-green hover:-translate-y-1 transition-all">
          <img src="/instagram.png" alt="Instagram" className="w-6 h-6" />
        </a>
      </div>

      <p className="text-xs md:text-sm font-medium text-gray-400">
        © 2026 YEPTA FREDO JANUARTA. ALL RIGHTS RESERVED.
      </p>
    </footer>
  );
}