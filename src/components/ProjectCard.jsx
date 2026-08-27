export default function ProjectCard({ title, desc, tag, tagColor = 'bg-neo-green', image, link }) {
  return (
    <div className="bg-white border-4 border-black shadow-neo flex flex-col h-full transition-transform hover:-translate-y-1">
      {/* Thumbnail Area */}
      <div className="border-b-4 border-black p-4 bg-[#E5E5DF] flex items-center justify-center h-72 relative overflow-hidden">
        <img 
          src={image || "/placeholder.jpg"} 
          alt={title} 
          className="max-h-full w-auto object-contain border-2 border-black bg-white shadow-sm"
        />
      </div>
      
      {/* Content Area */}
      <div className="p-6 flex flex-col justify-between flex-1">
        <div>
          <div className="flex justify-between items-start mb-4 gap-2">
            <h3 className="text-xl md:text-2xl font-bold uppercase leading-tight">{title}</h3>
            <span className={`${tagColor} px-3 py-1 text-xs font-bold border-2 border-black rounded-full whitespace-nowrap`}>
              {tag}
            </span>
          </div>
          <p className="text-gray-800 font-medium mb-6 line-clamp-3">
            {desc}
          </p>
        </div>
        
        {/* Tombol View Project menggunakan variabel 'link' huruf kecil */}
        <a 
          href={link || "#"} 
          target="_blank" 
          rel="noreferrer"
          className="w-full bg-white border-2 border-black px-4 py-2 font-bold uppercase text-sm shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-none transition-all text-center block"
        >
          View Project &rarr;
        </a>
      </div>
    </div>
  );
}