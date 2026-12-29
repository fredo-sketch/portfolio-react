import { useState } from 'react';

const FILTERS = ['All', 'Web', 'Mobile'];
const isMobile = (p) => p.tag.includes('Mobile');

export default function ProjectShowcase({ projects }) {
  const [filter, setFilter] = useState('All');
  const [activeId, setActiveId] = useState(projects[0].id);

  const list = projects.filter((p) => filter === 'All' || isMobile(p) === (filter === 'Mobile'));
  const active = list.find((p) => p.id === activeId) ?? list[0];

  return (
    <div>
      <div className="flex flex-wrap gap-3 mb-8">
        {FILTERS.map((f) => (
          <button key={f} onClick={() => setFilter(f)} aria-pressed={filter === f}
            className={`border-2 border-black px-4 py-2 text-sm font-bold uppercase ${filter === f ? 'bg-black text-white' : 'bg-white'}`}>
            {f}
          </button>
        ))}
      </div>

      <div className="border-4 border-black shadow-neo bg-white grid lg:grid-cols-5">
        <div className="lg:col-span-3 bg-[#E5E5DF] border-b-4 lg:border-b-0 lg:border-r-4 border-black p-4 h-64 md:h-[420px] flex items-center justify-center">
          <img src={active.image} alt={active.title} className="max-w-full max-h-full object-contain border-2 border-black bg-white" />
        </div>
        <div className="lg:col-span-2 p-6 md:p-8 flex flex-col items-start justify-center gap-4">
          <span className={`${active.tagColor} px-3 py-1 text-xs font-bold border-2 border-black rounded-full`}>{active.tag}</span>
          <h3 className="text-2xl md:text-3xl font-bold uppercase leading-tight">{active.title}</h3>
          <p className="font-medium text-gray-800">{active.desc}</p>
          <a href={active.link} target="_blank" rel="noreferrer"
            className="bg-neo-yellow border-4 border-black px-6 py-3 font-bold uppercase text-sm shadow-neo-sm hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none transition-all">
            View Project &rarr;
          </a>
        </div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mt-8">
        {list.map((p) => (
          <button key={p.id} onClick={() => setActiveId(p.id)} aria-pressed={active.id === p.id}
            className={`border-4 border-black p-2 text-left ${active.id === p.id ? 'bg-neo-yellow' : 'bg-white shadow-neo-sm'}`}>
            <img src={p.image} alt="" className="w-full h-20 object-contain bg-[#E5E5DF] border-2 border-black" />
            <span className="block mt-2 text-xs font-bold uppercase">{p.title}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
