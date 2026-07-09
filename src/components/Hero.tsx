import { ArrowRight, MapPin } from 'lucide-react';

const GithubIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-github"
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const LinkedinIcon = ({ size = 22 }: { size?: number }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="lucide lucide-linkedin"
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const Hero = () => {
  return (
    <section id="hero" className="pt-32 pb-20 md:pt-48 md:pb-32 px-6 md:px-12 max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
      <div className="flex-1 space-y-8 relative z-10">
        <div className="flex flex-wrap items-center gap-3">
          <div className="inline-block bg-bca/10 text-bca px-4 py-1.5 rounded-full font-medium text-sm border border-bca/20 shadow-sm">
            👋 Welcome to my portfolio
          </div>
          <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium bg-slate-100/80 px-4 py-1.5 rounded-full border border-slate-200/60 shadow-sm">
            <MapPin size={16} className="text-red-500" />
            <span>Kab. Bogor, Jawa Barat</span>
          </div>
        </div>
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight leading-tight">
          Shafar Yulianto Nugroho <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-bca to-cyan-500">
            Backend Developer
          </span>
        </h1>
        <p className="text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
          Saya adalah seorang <strong>Backend Developer</strong> yang kadang nyambi jadi <strong>DevOps</strong> dan <strong>IT Support</strong>. Berpengalaman dalam membangun sistem backend yang skalabel, merancang arsitektur microservices, serta mengelola infrastruktur modern menggunakan Node.js, Golang, PostgreSQL, Redis, dan Docker.
        </p>
        <div className="flex flex-wrap gap-4 pt-2">
          <a href="#experience" className="flex items-center gap-2 bg-bca text-white px-6 py-3.5 rounded-full font-semibold shadow-lg shadow-bca/30 hover:shadow-xl hover:bg-bca-light transition-all transform hover:-translate-y-1">
            View My Work <ArrowRight size={20} />
          </a>
          <div className="flex items-center gap-3 px-2">
            <a 
              href="https://github.com/katashafar?tab=repositories" 
              target="_blank" 
              rel="noopener noreferrer"
              title="GitHub"
              className="p-3 text-slate-400 hover:text-bca bg-white rounded-full shadow-sm border border-slate-100 hover:border-bca/30 transition-all hover:-translate-y-1"
            >
              <GithubIcon size={22} />
            </a>
            <a 
              href="https://www.linkedin.com/in/shafar-nugroho-b04a6b109/" 
              target="_blank" 
              rel="noopener noreferrer"
              title="LinkedIn"
              className="p-3 text-slate-400 hover:text-bca bg-white rounded-full shadow-sm border border-slate-100 hover:border-bca/30 transition-all hover:-translate-y-1"
            >
              <LinkedinIcon size={22} />
            </a>
          </div>
        </div>
      </div>
      <div className="flex-1 w-full relative">
        <div className="absolute inset-0 bg-gradient-to-tr from-bca/20 to-cyan-300/20 blur-3xl rounded-full transform rotate-12 scale-110 -z-10 animate-pulse"></div>
        <div className="bg-white p-2 rounded-2xl shadow-2xl border border-slate-100 transform md:rotate-2 hover:rotate-0 transition-all duration-500">
          <img 
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
            alt="Workspace" 
            className="rounded-xl w-full h-[400px] object-cover"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
