export default function Marquee() {
  const skills = ["REACT", "NODE.JS", "FLUTTER", "TAILWIND CSS", "MYSQL", "EXPRESS", "GIT"];
  
  // Render 2 kali agar animasi loopingnya tidak terputus (seamless)
  const marqueeContent = [...skills, ...skills, ...skills];

  return (
    <div className="w-full overflow-hidden border-b-4 border-black bg-neo-green flex whitespace-nowrap py-3">
      <div className="animate-marquee flex gap-10 w-max">
        {marqueeContent.map((item, index) => (
          <div key={index} className="flex items-center gap-10">
            <span className="text-2xl font-bold text-black uppercase tracking-widest">{item}</span>
            <span className="text-xl text-black">★</span>
          </div>
        ))}
      </div>
    </div>
  );
}