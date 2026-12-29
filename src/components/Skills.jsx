import { useState } from 'react';
import { SiReact, SiTailwindcss, SiNodedotjs, SiExpress, SiMysql, SiFlutter, SiGit } from 'react-icons/si';

const SKILLS = [
  { name: 'React', type: 'Frontend', Icon: SiReact, desc: 'Used to build CHILL and BakeMeLater.' },
  { name: 'Tailwind CSS', type: 'Frontend', Icon: SiTailwindcss, desc: 'Styling for CHILL, BakeMeLater, and this portfolio.' },
  { name: 'Node.js', type: 'Backend', Icon: SiNodedotjs, desc: 'Runtime for the BakeMeLater backend.' },
  { name: 'Express', type: 'Backend', Icon: SiExpress, desc: 'API layer of BakeMeLater.' },
  { name: 'MySQL', type: 'Backend', Icon: SiMysql, desc: 'Database for BakeMeLater.' },
  { name: 'Flutter', type: 'Mobile', Icon: SiFlutter, desc: 'Used to build WeLink Customer and Merchant.' },
  { name: 'Git', type: 'Tools', Icon: SiGit, desc: 'Version control for my projects.' },
];
const TYPES = ['All', 'Frontend', 'Backend', 'Mobile', 'Tools'];

export default function Skills() {
  const [type, setType] = useState('All');
  const [active, setActive] = useState(SKILLS[0]);

  const pick = (t) => {
    setType(t);
    if (t !== 'All') setActive(SKILLS.find((s) => s.type === t));
  };

  return (
    <section id="skills" className="scroll-mt-20 p-8 md:p-16 bg-neo-bg border-b-4 border-black">
      <h2 className="text-4xl md:text-5xl font-bold uppercase mb-8 border-b-4 border-black inline-block pb-2">
        My Skills
      </h2>
      <div className="flex flex-wrap gap-3 mb-8">
        {TYPES.map((t) => (
          <button key={t} onClick={() => pick(t)} aria-pressed={type === t}
            className={`border-2 border-black px-4 py-2 text-sm font-bold uppercase ${type === t ? 'bg-black text-white' : 'bg-white'}`}>
            {t}
          </button>
        ))}
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-5">
        {SKILLS.filter((s) => type === 'All' || s.type === type).map((s) => (
          <button key={s.name} onClick={() => setActive(s)} aria-pressed={active.name === s.name}
            className={`border-4 border-black p-5 flex flex-col items-center gap-3 font-bold uppercase text-sm transition-all ${active.name === s.name ? 'bg-neo-yellow translate-x-[4px] translate-y-[4px]' : 'bg-white shadow-neo hover:-translate-y-1'}`}>
            <s.Icon className="w-10 h-10" aria-hidden="true" />
            {s.name}
          </button>
        ))}
      </div>
      <div className="mt-8 border-4 border-black bg-white shadow-neo p-6">
        <p className="text-xl font-bold uppercase">{active.name}</p>
        <p className="font-medium">{active.desc}</p>
      </div>
    </section>
  );
}
