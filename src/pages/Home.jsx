import Marquee from '../components/Marquee';
import ProjectShowcase from '../components/ProjectShowcase';
import About from '../components/About';
import Skills from '../components/Skills';
import LazyCertificate from '../components/LazyCertificate';
import TechBalls from '../components/TechBalls';

export default function Home() {
  // Fungsi buat scroll otomatis ke section myprojects
  const scrollToProjects = () => {
    const element = document.getElementById('myprojects');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };
  const projects = [
    {
      id: 1,
      title: "CHILL",
      desc: "Netflix-style media streaming platform interface, built with React.js and Tailwind CSS.",
      tag: "Interface / React",
      tagColor: "bg-neo-green",
      image: "/chill.webp",
      link: "https://chill-react-plum.vercel.app"
    },
    {
      id: 2,
      title: "BakeMeLater",
      desc: "E-commerce website for artisan bakery products, built with React and Tailwind CSS, connected to a Node.js/Express backend.",
      tag: "Web App",
      tagColor: "bg-neo-pink",
      image: "/bakemelater.webp",
      link: "https://bake-me-later.vercel.app"
    },
    {
      id: 3,
      title: "WeLink Customer",
      desc: "Shared loyalty platform for Indonesian SMEs - developed as a project for the GEMASTIK Business Development competition.",
      tag: "Mobile App / Flutter",
      tagColor: "bg-neo-yellow",
      image: "/customer.webp",
      link: "https://welink-app-bice.vercel.app"
    },
    {
      id: 4,
      title: "WeLink Merchant",
      desc: "Shared loyalty platform for Indonesian SMEs - developed as a project for the GEMASTIK Business Development competition.",
      tag: "Mobile App / Flutter",
      tagColor: "bg-neo-yellow",
      image: "/merchant.webp",
      link: "https://welink-merchant.vercel.app/"
    },
     {
      id: 5,
      title: "Phelya Express",
      desc: "A parcel delivery web application designed for three roles: customers, couriers, and admins. Send, track, deliver, and manage packages (all on a single platform—with transparent pricing and real-time notifications.)",
      tag: "Web App",
      tagColor: "bg-neo-pink",
      image: "/phelya.webp",
      link: "https://phelya-express.vercel.app/"
    }
  ];
const certificates = [
  {
    id: 1,
    title: 'Full Stack Developer Bootcamp',
    issuer: 'HariSenin.com',
    year: '2026',
    badgeColor: 'bg-neo-yellow',
    pdfUrl: '/cert-harisenin.pdf',
  },
];



  return (
    <main>
      {/* Hero Section */}
      <section className="relative isolate overflow-hidden flex flex-col md:flex-row border-b-4 border-black bg-neo-bg">
        <div className="w-full md:w-1/2 p-8 pb-24 md:p-16 md:pb-28 flex flex-col justify-center relative isolate overflow-hidden order-2 md:order-1 border-t-4 md:border-t-0 md:border-r-4 border-black">
          <div aria-hidden="true" className="absolute top-6 left-0 -z-10 flex w-max animate-marquee whitespace-nowrap text-8xl md:text-9xl font-bold uppercase opacity-[0.06] select-none">
            <span className="pr-8">React • Node • Flutter •</span>
            <span className="pr-8">React • Node • Flutter •</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold uppercase leading-tight mb-6">
            Fullstack Developer
          </h1>
          <p className="text-lg md:text-xl font-medium mb-8 max-w-md">
         Hello world 👋, my name is Yepta. I'm an Information Systems student at UNNES who's lowkey obsessed with building robust full-stack apps and clean database systems. On a mission to write code that actually makes an impact and brings cool digital ideas to life.
          </p>
          <div className="flex flex-wrap gap-4">
            <button  onClick={scrollToProjects} className="bg-neo-yellow border-4 border-black px-6 py-3 font-bold uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-sm transition-all">
              See My Projects
            </button>
        <a 
    href="https://sandlab-studio.vercel.app/" 
    target="_blank" 
    rel="noreferrer"
    className="bg-white border-4 border-black px-6 py-3 font-bold uppercase shadow-neo hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-neo-sm transition-all inline-block text-center"
  >
    Web Services
  </a>
</div>
        </div>

        <div className="w-full md:w-1/2 p-8 flex items-center justify-center bg-white relative overflow-hidden order-1 md:order-2">
          <div className="w-64 h-64 md:w-96 md:h-96 rounded-full border-4 border-black overflow-hidden relative z-10 bg-neo-bg">
             <img src="/profile.webp" alt="Profile" className="w-full h-full object-cover" />
          </div>
          <div className="absolute top-10 right-10 md:top-20 md:right-20 w-24 h-24 bg-neo-pink rounded-full border-4 border-black"></div>
        </div>
        <TechBalls />
      </section>

      {/* Marquee Teks Gerak */}
      <Marquee />

      <About projectCount={projects.length} certificateCount={certificates.length} />
      <Skills />

      {/* Main Content Area */}
      <section className="p-8 md:p-16 bg-white">

        {/* Selected Works Title */}
        <h2 id="myprojects" className="scroll-mt-28 text-4xl md:text-5xl font-bold uppercase mb-10 border-b-4 border-black inline-block pb-2">
          My Projects
        </h2>

        <ProjectShowcase projects={projects} />
      </section>
      <section id="certificates" className="scroll-mt-20 p-8 md:p-16 bg-neo-bg border-t-4 border-black">
  <div className="max-w-4xl mx-auto">
    <h2 className="text-4xl md:text-5xl font-bold uppercase mb-10 border-b-4 border-black inline-block pb-2">
      My Certificates
    </h2>

    <div className="w-full">
      {certificates.map((cert) => (
        <LazyCertificate
  key={cert.id}
  title={cert.title}
  issuer={cert.issuer}
  year={cert.year}
  badgeColor={cert.badgeColor}
  pdfUrl={cert.pdfUrl}
  credentialUrl={cert.credentialUrl}
/>

      ))}
    </div>
  </div>
</section>

    </main>
  );
}