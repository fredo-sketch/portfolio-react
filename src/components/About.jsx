const card = 'border-4 border-black shadow-neo p-6';

export default function About({ projectCount, certificateCount }) {
  return (
    <section id="about" className="scroll-mt-20 p-8 md:p-16 bg-white border-b-4 border-black">
      <h2 className="text-4xl md:text-5xl font-bold uppercase mb-10 border-b-4 border-black inline-block pb-2">
        About Me
      </h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className={`${card} col-span-2 md:col-span-1 md:row-span-2 bg-neo-pink flex flex-col gap-4`}>
          <img src="/profile.webp" alt="Yepta" className="w-full aspect-square md:aspect-auto md:flex-1 min-h-0 object-cover border-4 border-black" />
          <p className="font-bold uppercase">Yepta Fredo Januarta</p>
        </div>
        <div className={`${card} col-span-2 bg-neo-bg`}>
          <h3 className="text-xl font-bold uppercase mb-2">Who I Am</h3>
          <p className="font-medium">
            An Information Systems student at UNNES who enjoys building full-stack apps and designing clean database systems.
          </p>
        </div>
        <div className={`${card} bg-neo-yellow`}>
          <p className="text-5xl font-bold">{projectCount}</p>
          <p className="font-bold uppercase text-sm">Projects</p>
        </div>
        <div className={`${card} col-span-2 bg-white`}>
          <h3 className="text-xl font-bold uppercase mb-2">How I Work</h3>
          <p className="font-medium">
            Understand the problem, design the data, build the interface, then keep improving it.
          </p>
        </div>
        <div className={`${card} bg-neo-green`}>
          <p className="text-5xl font-bold">{certificateCount}</p>
          <p className="font-bold uppercase text-sm">Certificate</p>
        </div>
      </div>
    </section>
  );
}
