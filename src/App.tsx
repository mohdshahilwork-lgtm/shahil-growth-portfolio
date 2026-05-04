import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  ArrowUpRight, 
  Instagram, 
  Linkedin, 
  MessageSquare, 
  Phone, 
  ExternalLink,
  ChevronDown,
  Globe,
  TrendingUp,
  Search,
  Users
} from 'lucide-react';

// --- Types ---
interface Project {
  title: string;
  description: string;
  link: string;
  tags: string[];
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    title: "Samsung Store Kanpur",
    description: "Multi-channel digital marketing strategy that significantly improved SEO rankings and online visibility for authorized retail outlets.",
    link: "https://www.samsungstorekanpur.com/",
    tags: ["SEO", "Visibility"]
  },
  {
    title: "Baba Biryani",
    description: "Social media branding and local SEO campaign that boosted community engagement and established a strong digital footprint.",
    link: "https://bababiryaniksa.com/",
    tags: ["Branding", "Social Media"]
  },
  {
    title: "Dr. Anand Jha",
    description: "End-to-end digital presence creation including a professional website and medical-specific SEO to attract new patients.",
    link: "https://dranandjha.com/",
    tags: ["Web Dev", "Medical SEO"]
  },
  {
    title: "Raasa Ayurved",
    description: "Ayurvedic brand scaling through targeted organic reach strategies and lifestyle-focused digital marketing.",
    link: "https://raasaayurved.com/",
    tags: ["Organic Growth", "Branding"]
  },
  {
    title: "My Travellers Choice",
    description: "Conversion-optimized marketing funnel for a travel agency, resulting in increased booking inquiries and platform engagement.",
    link: "https://mytravellerschoice.com/",
    tags: ["Lead Gen", "Engagement"]
  },
  {
    title: "Sona Chandis",
    description: "A luxury jewelry marketing strategy focused on design optimization and high-end digital storytelling.",
    link: "https://www.sonachandis.com/",
    tags: ["Luxury", "Optimization"]
  }
];

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4 bg-slate-950/80 backdrop-blur-xl border-b border-slate-800' : 'py-6 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-xl font-display font-bold tracking-tighter"
        >
          MS<span className="text-sky-500">.</span>
        </motion.div>
        
        <div className="hidden md:flex gap-8">
          {['About', 'Projects', 'Contact'].map((item) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              whileHover={{ y: -2 }}
              className="text-sm font-medium text-slate-400 hover:text-white transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        <motion.a
          href="https://wa.me/918090603227"
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="bg-sky-500 hover:bg-sky-400 text-slate-950 px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-colors flex items-center gap-2"
        >
          Hire Me
        </motion.a>
      </div>
    </nav>
  );
};

const ProjectCard = ({ project, index }: { project: Project; index: number }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative bg-slate-900/50 border border-slate-800 rounded-3xl p-8 hover:bg-slate-800/50 transition-all duration-500 overflow-hidden"
    >
      <div className="relative z-10">
        <div className="flex gap-2 mb-6">
          {project.tags.map(tag => (
            <span key={tag} className="text-[10px] font-bold uppercase tracking-wider text-sky-400 bg-sky-400/10 px-2 py-1 rounded">
              {tag}
            </span>
          ))}
        </div>
        
        <h3 className="text-2xl font-display font-medium text-white mb-4 leading-tight">
          {project.title}
        </h3>
        
        <p className="text-slate-400 text-sm leading-relaxed mb-10 line-clamp-3">
          {project.description}
        </p>
        
        <a 
          href={project.link} 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold text-white group-hover:text-sky-400 transition-colors"
        >
          View Project <ArrowUpRight className="w-4 h-4 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1" />
        </a>
      </div>

      {/* Decorative gradient */}
      <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-sky-500/5 blur-3xl rounded-full group-hover:bg-sky-500/10 transition-colors" />
    </motion.div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen text-slate-200">
      <Navbar />

      <main>
        {/* --- Hero Section --- */}
        <section id="about" className="relative pt-40 pb-20 px-6 overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-sky-500/10 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-20 left-0 w-[400px] h-[400px] bg-indigo-500/5 blur-[120px] rounded-full pointer-events-none" />

          <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
            <div className="flex-1 text-center md:text-left">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-8xl font-display font-bold text-white mb-6 leading-[0.9] tracking-tighter">
                  MOHD<br />
                  <span className="text-transparent border-b-4 border-sky-500/30 bg-clip-text bg-gradient-to-r from-sky-400 to-indigo-400 uppercase">SHAHIL</span>
                </h1>
                <p className="text-xl md:text-2xl text-slate-400 mb-8 max-w-xl font-light">
                  Digital Marketing Expert & Growth Strategist helping brands transcend their digital boundaries.
                </p>
                
                <div className="flex flex-wrap justify-center md:justify-start gap-4">
                  <a 
                    href="#projects" 
                    className="px-8 py-4 bg-white text-slate-950 rounded-full font-bold text-sm tracking-widest uppercase transition-transform hover:scale-105 active:scale-95"
                  >
                    View Projects
                  </a>
                  <a 
                    href="#contact" 
                    className="px-8 py-4 border border-slate-700 hover:border-slate-500 rounded-full font-bold text-sm tracking-widest uppercase transition-colors"
                  >
                    Contact Me
                  </a>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 1 }}
                className="mt-16 flex justify-center md:justify-start gap-12 border-t border-slate-800 pt-12"
              >
                {[
                  { label: "Growth", icon: TrendingUp },
                  { label: "SEO", icon: Search },
                  { label: "Engagement", icon: Users },
                  { label: "Global", icon: Globe }
                ].map((item, i) => (
                  <div key={i} className="flex flex-col items-center md:items-start gap-2">
                    <item.icon className="w-5 h-5 text-sky-500" />
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-500">{item.label}</span>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* About Blurb / "Image" placeholder context */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="flex-1 w-full max-w-md"
            >
              <div className="relative aspect-square rounded-[3rem] bg-gradient-to-br from-sky-500 to-indigo-600 p-1">
                <div className="w-full h-full bg-slate-900 rounded-[2.9rem] flex flex-col justify-center p-12 overflow-hidden relative">
                  <div className="absolute top-0 right-0 p-8">
                     <span className="text-6xl text-sky-500/20 font-bold">SM</span>
                  </div>
                  <h2 className="text-3xl font-display font-medium text-white mb-6">Expertise</h2>
                  <p className="text-slate-400 mb-6 leading-relaxed">
                    Dedicated to transforming business goals into measurable online success. My focus remains on sustainable growth through traffic, high-quality leads, and brand authority.
                  </p>
                  <div className="space-y-4">
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} whileInView={{ width: '95%' }} className="h-full bg-sky-500 rounded-full" />
                    </div>
                    <div className="h-1 w-full bg-slate-800 rounded-full overflow-hidden">
                       <motion.div initial={{ width: 0 }} whileInView={{ width: '88%' }} className="h-full bg-indigo-500 rounded-full" />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute bottom-10 left-1/2 -translate-x-1/2 text-slate-600"
          >
            <ChevronDown className="w-6 h-6" />
          </motion.div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects" className="py-32 px-6 bg-slate-950 relative">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-sky-500 mb-4 block">Selected Works</span>
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white tracking-tighter">
                  DIGITAL IMPACT
                </h2>
              </div>
              <p className="max-w-md text-slate-400 font-light text-lg">
                Driving tangible results for industry leaders and growing brands across varied sectors.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, i) => (
                <ProjectCard key={i} project={project} index={i} />
              ))}
            </div>
          </div>
        </section>

        {/* --- Contact Section --- */}
        <section id="contact" className="py-32 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="bg-gradient-to-br from-slate-900 to-indigo-950/20 border border-slate-800 rounded-[3rem] p-8 md:p-20 relative overflow-hidden">
              <div className="relative z-10 max-w-2xl">
                <h2 className="text-4xl md:text-7xl font-display font-bold text-white mb-8 tracking-tighter">
                  LET'S BUILD<br />YOUR GROWTH.
                </h2>
                
                <div className="space-y-6 mb-12">
                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-sky-500 transition-colors group-hover:bg-sky-500 group-hover:text-slate-950">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Contact Number</p>
                      <p className="text-xl font-medium text-white">8090603227</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 group cursor-pointer">
                    <div className="w-12 h-12 rounded-full bg-slate-800 flex items-center justify-center text-sky-500 transition-colors group-hover:bg-sky-500 group-hover:text-slate-950">
                      <MessageSquare className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-widest text-slate-500">Fast Response</p>
                      <p className="text-xl font-medium text-white">Available on WhatsApp</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-4">
                  <a 
                    href="https://wa.me/918090603227" 
                    target="_blank" 
                    className="flex items-center gap-2 px-8 py-4 bg-sky-500 hover:bg-sky-400 text-slate-950 rounded-full font-bold text-sm tracking-widest uppercase transition-all"
                  >
                   Chat on WhatsApp <ExternalLink className="w-4 h-4" />
                  </a>
                  <div className="flex gap-4">
                    <a href="https://www.instagram.com/sahi.lsheikh1777" target="_blank" className="w-14 h-14 border border-slate-700 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-colors">
                      <Instagram className="w-6 h-6" />
                    </a>
                    <a href="https://www.linkedin.com/in/mohdshahil786" target="_blank" className="w-14 h-14 border border-slate-700 rounded-full flex items-center justify-center hover:bg-white hover:text-slate-950 transition-colors">
                      <Linkedin className="w-6 h-6" />
                    </a>
                  </div>
                </div>
              </div>

              {/* Decorative element */}
              <div className="absolute top-0 right-0 w-1/2 h-full hidden lg:flex items-center justify-center">
                 <div className="relative">
                    <motion.div 
                      animate={{ rotate: 360 }}
                      transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                      className="w-80 h-80 border border-slate-800 rounded-full flex items-center justify-center border-dashed"
                    />
                    <div className="absolute inset-0 flex items-center justify-center flex-col">
                       <span className="text-4xl font-display font-bold text-sky-500/20">GROW</span>
                       <span className="text-4xl font-display font-bold text-indigo-500/20">SCALE</span>
                    </div>
                 </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 px-6 border-t border-slate-900">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold uppercase tracking-widest text-slate-500">
            © 2026 MOHD SHAHIL | Digital Marketing Expert
          </p>
          <div className="flex gap-8">
             <a href="#about" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white">Top</a>
             <span className="text-slate-800">|</span>
             <a href="#projects" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white">Portfolio</a>
             <span className="text-slate-800">|</span>
             <a href="#contact" className="text-[10px] font-bold uppercase tracking-widest text-slate-500 hover:text-white">Connect</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
