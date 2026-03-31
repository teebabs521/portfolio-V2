import React, { useState, useEffect, useRef } from 'react';
import { 
  Code2, Server, Database, Cloud, Terminal, Layers, Shield, Zap, 
  Smartphone, Layout, Heart, Sparkles, ArrowUpRight, ArrowRight, 
  Github, Linkedin, Mail, MapPin, Star, Quote, Menu, X, 
  Sun, Moon, CheckCircle2, Coffee, Rocket, BarChart3, ShoppingCart, 
  MessageSquare, Globe, ExternalLink, FileCode, Award, Building2, Film
} from 'lucide-react';
import { useInView, useMouseParallax, useScrollY } from './hooks/useAnimations';
import { projects, skillCategories, services, testimonials, techStack, stats } from './data/portfolioData';

// Icon mapping for projects
const projectIcons = {
  'BLAC Awards': Award,
  'New Grade Construction': Building2,
  'ShopHub E-Commerce': ShoppingCart,
  'Weather App': Cloud,
  'MovieApp': Film,
  'Rakia': Rocket,
};

// Icon mapping for skill categories
const skillCategoryIcons = {
  'Frontend Development': Layout,
  'Backend Development': Server,
  'Tools & DevOps': Cloud,
};

// Icon mapping for services
const serviceIcons = {
  '01': Code2,
  '02': Server,
  '03': Database,
  '04': Cloud,
  '05': Smartphone,
  '06': Shield,
};

// Animation Components
const TextReveal = ({ children, delay = 0, className = '' }) => {
  const [ref, inView] = useInView();
  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div 
        className="transition-all duration-1000 ease-out" 
        style={{ 
          transform: inView ? 'translateY(0)' : 'translateY(100%)', 
          opacity: inView ? 1 : 0, 
          transitionDelay: `${delay}ms` 
        }}
      >
        {children}
      </div>
    </div>
  );
};

const FadeInScale = ({ children, delay = 0, className = '' }) => {
  const [ref, inView] = useInView();
  return (
    <div 
      ref={ref} 
      className={className} 
      style={{ 
        transform: inView ? 'scale(1)' : 'scale(0.9)', 
        opacity: inView ? 1 : 0, 
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${delay}ms` 
      }}
    >
      {children}
    </div>
  );
};

const ParallaxLayer = ({ children, speed = 1, mouse, scrollY, className = '', style = {} }) => (
  <div 
    className={className} 
    style={{ 
      ...style, 
      transform: `translate3d(${mouse.x * speed * 50}px, ${mouse.y * speed * 50 + scrollY * speed * 0.05}px, 0)`, 
      transition: 'transform 0.3s ease-out' 
    }}
  >
    {children}
  </div>
);

const MagneticButton = ({ children, className, href }) => {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const ref = useRef(null);
  
  const handleMove = (e) => { 
    if (!ref.current) return; 
    const r = ref.current.getBoundingClientRect(); 
    setPos({ x: (e.clientX - r.left - r.width / 2) * 0.3, y: (e.clientY - r.top - r.height / 2) * 0.3 }); 
  };
  
  return (
    <a 
      href={href} 
      ref={ref} 
      onMouseMove={handleMove} 
      onMouseLeave={() => setPos({ x: 0, y: 0 })} 
      className={className} 
      style={{ transform: `translate(${pos.x}px, ${pos.y}px)`, transition: 'transform 0.3s ease-out', display: 'inline-flex' }}
    >
      {children}
    </a>
  );
};

// Card Components
const ProjectCard = ({ project, index, dark }) => {
  const [ref, inView] = useInView();
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  
  const handleMove = (e) => { 
    if (!cardRef.current) return; 
    const r = cardRef.current.getBoundingClientRect(); 
    setTilt({ 
      x: ((e.clientY - r.top) / r.height - 0.5) * 20, 
      y: -((e.clientX - r.left) / r.width - 0.5) * 20 
    }); 
  };
  
  const Icon = projectIcons[project.title] || Code2;
  
  const projectUrl = project.liveUrl || project.github || '#';
  
  return (
    <a 
      href={projectUrl}
      target={projectUrl !== '#' ? '_blank' : '_self'}
      rel="noopener noreferrer"
      ref={ref} 
      style={{ 
        opacity: inView ? 1 : 0, 
        transform: inView ? 'translateY(0)' : 'translateY(80px)', 
        transition: `all 0.8s cubic-bezier(0.16, 1, 0.3, 1) ${index * 150}ms`, 
        perspective: '1000px',
        display: 'block'
      }}
    >
      <div 
        ref={cardRef} 
        className="relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer group" 
        onMouseMove={handleMove} 
        onMouseEnter={() => setHovered(true)} 
        onMouseLeave={() => { setTilt({ x: 0, y: 0 }); setHovered(false); }}
        style={{ 
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y}deg) scale(${hovered ? 1.02 : 1})`, 
          transformStyle: 'preserve-3d', 
          transition: 'transform 0.3s ease-out' 
        }}
      >
        <div className="absolute inset-0 transition-transform duration-700" style={{ background: project.gradient, transform: hovered ? 'scale(1.2)' : 'scale(1)' }} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        
        <div className="absolute top-6 left-6 transition-transform duration-500" style={{ transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1)' }}>
          <div className="w-14 h-14 rounded-2xl bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30">
            <Icon size={28} className="text-white" />
          </div>
        </div>
        
        <div className="absolute bottom-0 left-0 right-0 p-8">
          <div className="transition-transform duration-500" style={{ transform: hovered ? 'translateY(0)' : 'translateY(10px)' }}>
            <div className="flex items-center gap-3 mb-3">
              <span className="w-12 h-0.5 bg-[#FE7F2D] rounded-full" />
              <span className="text-xs uppercase tracking-[0.2em] text-white/80 font-medium">{project.category}</span>
            </div>
            <h3 className="text-2xl md:text-3xl text-white font-semibold serif-font">{project.title}</h3>
            <p className="text-white/70 mt-2 text-sm leading-relaxed">{project.description}</p>
            <div className="flex gap-2 mt-4 flex-wrap">
              {project.tags.map((tag, i) => (
                <span key={i} className="px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white/90 text-xs border border-white/20 mono-font">{tag}</span>
              ))}
            </div>
          </div>
        </div>
        
        <div className="absolute top-6 right-6 flex gap-2">
          {project.liveUrl && (
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transition-all duration-500" style={{ transform: hovered ? 'scale(1)' : 'scale(0)', opacity: hovered ? 1 : 0 }}>
              <ExternalLink size={18} className="text-white" />
            </div>
          )}
          {project.github && (
            <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/30 transition-all duration-500" style={{ transform: hovered ? 'scale(1)' : 'scale(0)', opacity: hovered ? 1 : 0 }}>
              <Github size={18} className="text-white" />
            </div>
          )}
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center transition-all duration-500" style={{ transform: hovered ? 'scale(1)' : 'scale(0)', opacity: hovered ? 1 : 0 }}>
            <ArrowUpRight size={20} className="text-[#233D4D]" />
          </div>
        </div>
      </div>
    </a>
  );
};

const SkillBar = ({ skill, index, inView, dark }) => (
  <div className="mb-6" style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateX(0)' : 'translateX(-30px)', transition: `all 0.6s ease-out ${index * 100}ms` }}>
    <div className="flex justify-between mb-2">
      <span className={`font-medium ${dark ? 'text-white' : 'text-[#233D4D]'}`}>{skill.name}</span>
      <span className={`mono-font text-sm ${dark ? 'text-white/60' : 'text-[#233D4D]/60'}`}>{skill.level}%</span>
    </div>
    <div className={`h-2 rounded-full overflow-hidden ${dark ? 'bg-white/10' : 'bg-[#233D4D]/10'}`}>
      <div className="h-full rounded-full bg-gradient-to-r from-[#FE7F2D] to-[#215E61] transition-all duration-1000 ease-out" style={{ width: inView ? `${skill.level}%` : '0%', transitionDelay: `${index * 100 + 300}ms` }} />
    </div>
    <p className={`text-xs mt-1 ${dark ? 'text-white/40' : 'text-[#233D4D]/50'}`}>{skill.description}</p>
  </div>
);

const ServiceCard = ({ service, index, dark }) => {
  const [ref, inView] = useInView();
  const [hovered, setHovered] = useState(false);
  const Icon = serviceIcons[service.number] || Code2;
  
  return (
    <div 
      ref={ref} 
      onMouseEnter={() => setHovered(true)} 
      onMouseLeave={() => setHovered(false)}
      className={`group relative p-8 rounded-3xl border-2 transition-all duration-500 overflow-hidden ${dark ? 'bg-[#233D4D]/30 border-[#215E61]/40 hover:border-[#FE7F2D]' : 'bg-white border-[#215E61]/20 hover:border-[#FE7F2D] shadow-xl hover:shadow-2xl'}`}
      style={{ opacity: inView ? 1 : 0, transform: inView ? 'translateY(0)' : 'translateY(60px)', transitionDelay: `${index * 100}ms` }}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-[#FE7F2D]/5 to-[#215E61]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative flex flex-col md:flex-row items-start gap-6">
        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 transition-all duration-500 ${dark ? 'bg-[#215E61]/50' : 'bg-gradient-to-br from-[#FE7F2D]/20 to-[#215E61]/20'}`} style={{ transform: hovered ? 'scale(1.1) rotate(-5deg)' : 'scale(1)' }}>
          <Icon size={32} className={`transition-colors duration-300 ${hovered ? 'text-[#FE7F2D]' : (dark ? 'text-white/70' : 'text-[#233D4D]')}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-3">
            <span className={`text-5xl font-light elegant-font transition-colors duration-300 ${hovered ? 'text-[#FE7F2D]' : (dark ? 'text-[#215E61]' : 'text-[#215E61]/30')}`}>{service.number}</span>
            <h3 className={`text-xl font-semibold ${dark ? 'text-white' : 'text-[#233D4D]'}`}>{service.title}</h3>
          </div>
          <p className={`leading-relaxed mb-4 ${dark ? 'text-white/60' : 'text-[#233D4D]/70'}`}>{service.description}</p>
          <div className="flex flex-wrap gap-2">
            {service.features.map((f, i) => (
              <span key={i} className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium ${dark ? 'bg-[#215E61]/30 text-white/80' : 'bg-[#215E61]/10 text-[#233D4D]'}`}>
                <CheckCircle2 size={12} className="text-[#FE7F2D]" />{f}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const TestimonialCard = ({ testimonial, isActive, dark }) => (
  <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-8 transition-all duration-700" style={{ opacity: isActive ? 1 : 0, transform: isActive ? 'translateX(0) scale(1)' : 'translateX(100px) scale(0.9)', pointerEvents: isActive ? 'auto' : 'none' }}>
    <Quote size={56} className="text-[#FE7F2D]/30 mb-6" />
    <p className={`text-xl md:text-2xl lg:text-3xl font-light leading-relaxed max-w-4xl serif-font ${dark ? 'text-white' : 'text-[#233D4D]'}`}>{testimonial.quote}</p>
    <div className="mt-10 flex items-center gap-4">
      <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#FE7F2D] to-[#215E61] flex items-center justify-center shadow-lg">
        <span className="text-xl font-bold text-white">{testimonial.name.charAt(0)}</span>
      </div>
      <div className="text-left">
        <p className={`font-semibold text-lg ${dark ? 'text-white' : 'text-[#233D4D]'}`}>{testimonial.name}</p>
        <p className={`text-sm ${dark ? 'text-white/60' : 'text-[#233D4D]/60'}`}>{testimonial.role}</p>
      </div>
    </div>
    <div className="flex gap-1.5 mt-6">{[...Array(5)].map((_, i) => (<Star key={i} size={18} className="text-[#FE7F2D] fill-[#FE7F2D]" />))}</div>
  </div>
);

// Main App Component
export default function App() {
  const [dark, setDark] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeTesti, setActiveTesti] = useState(0);
  const [activeSkillTab, setActiveSkillTab] = useState(0);
  const mouse = useMouseParallax();
  const scrollY = useScrollY();
  const [skillsRef, skillsInView] = useInView(0.2);

  useEffect(() => { 
    const interval = setInterval(() => setActiveTesti(p => (p + 1) % testimonials.length), 5000); 
    return () => clearInterval(interval); 
  }, []);

  const nav = ['Work', 'Services', 'Skills', 'About', 'Contact'];
  const statIcons = [Rocket, Star, Heart, Zap];
  const socials = [Github, Linkedin, X];

  return (
    <div className={`min-h-screen overflow-x-hidden transition-colors duration-700 ${dark ? 'bg-[#0D1B1E]' : 'bg-gradient-to-br from-[#FFF8F3] via-white to-[#F0F7F7]'}`} style={{ fontFamily: "'Inter', sans-serif" }}>
      
      {/* Theme Toggle */}
      <button onClick={() => setDark(!dark)} className="fixed bottom-8 right-8 z-50 w-16 h-16 rounded-full flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-500 animate-pulse-glow" style={{ background: `linear-gradient(135deg, ${dark ? '#FE7F2D' : '#233D4D'}, #215E61)` }} aria-label="Toggle theme">
        {dark ? <Sun size={28} className="text-white" /> : <Moon size={28} className="text-white" />}
      </button>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${scrollY > 100 ? (dark ? 'bg-[#0D1B1E]/95 backdrop-blur-xl shadow-2xl' : 'bg-white/95 backdrop-blur-xl shadow-2xl') : ''}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 py-5 flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FE7F2D] to-[#215E61] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
              <Terminal size={24} className="text-white" />
            </div>
            <span className={`text-2xl font-bold ${dark ? 'text-white' : 'text-[#233D4D]'}`}>
              <span className="serif-font">Tunde</span>
              <span className="script-font text-3xl text-[#FE7F2D]">Dev</span>
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className={`relative text-sm font-medium group ${dark ? 'text-white/70 hover:text-white' : 'text-[#233D4D]/70 hover:text-[#233D4D]'}`}>
                {n}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-[#FE7F2D] to-[#215E61] group-hover:w-full transition-all duration-300 rounded-full" />
              </a>
            ))}
            <MagneticButton href="#contact" className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-[#FE7F2D] to-[#215E61] text-white rounded-full text-sm font-semibold hover:shadow-xl hover:shadow-[#FE7F2D]/30 transition-all duration-500">
              <Mail size={18} />Let's Talk
            </MagneticButton>
          </div>
          
          <button className="md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">
            {menuOpen ? <X size={28} className={dark ? 'text-white' : 'text-[#233D4D]'} /> : <Menu size={28} className={dark ? 'text-white' : 'text-[#233D4D]'} />}
          </button>
        </div>
        
        {menuOpen && (
          <div className={`md:hidden px-6 py-8 flex flex-col gap-6 ${dark ? 'bg-[#0D1B1E]/98' : 'bg-white/98'} backdrop-blur-xl`}>
            {nav.map(n => (
              <a key={n} href={`#${n.toLowerCase()}`} className={`flex items-center gap-4 text-2xl ${dark ? 'text-white' : 'text-[#233D4D]'}`} onClick={() => setMenuOpen(false)}>
                <ArrowRight size={24} className="text-[#FE7F2D]" />{n}
              </a>
            ))}
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden pt-24">
        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={0.5} className="absolute top-[10%] left-[5%] w-[400px] h-[400px] rounded-full opacity-30 blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, #FE7F2D 0%, transparent 70%)' }}>
          <div className="animate-float w-full h-full" />
        </ParallaxLayer>
        
        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={-0.3} className="absolute bottom-[10%] right-[5%] w-[500px] h-[500px] rounded-full opacity-25 blur-3xl pointer-events-none" style={{ background: 'radial-gradient(circle, #215E61 0%, transparent 70%)' }}>
          <div className="animate-float-reverse w-full h-full" />
        </ParallaxLayer>

        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={2} className="absolute top-[15%] left-[8%]">
          <div className={`w-16 h-16 rounded-2xl backdrop-blur-sm flex items-center justify-center animate-float border ${dark ? 'bg-[#FE7F2D]/10 border-[#FE7F2D]/20' : 'bg-white/50 border-[#FE7F2D]/20 shadow-lg'}`}>
            <Code2 size={32} className="text-[#FE7F2D]" />
          </div>
        </ParallaxLayer>
        
        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={-1.5} className="absolute top-[25%] right-[12%]">
          <div className={`w-14 h-14 rounded-2xl backdrop-blur-sm flex items-center justify-center animate-float-reverse border ${dark ? 'bg-[#215E61]/10 border-[#215E61]/20' : 'bg-white/50 border-[#215E61]/20 shadow-lg'}`} style={{ animationDelay: '-2s' }}>
            <Server size={28} className="text-[#215E61]" />
          </div>
        </ParallaxLayer>
        
        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={1.2} className="absolute bottom-[25%] left-[12%]">
          <div className={`w-12 h-12 rounded-xl backdrop-blur-sm flex items-center justify-center animate-float border ${dark ? 'bg-[#233D4D]/20 border-[#233D4D]/20' : 'bg-white/50 border-[#233D4D]/20 shadow-lg'}`} style={{ animationDelay: '-3s' }}>
            <Database size={24} className={dark ? 'text-white/60' : 'text-[#233D4D]'} />
          </div>
        </ParallaxLayer>
        
        <ParallaxLayer mouse={mouse} scrollY={scrollY} speed={-2} className="absolute bottom-[30%] right-[8%]">
          <div className={`w-14 h-14 rounded-2xl backdrop-blur-sm flex items-center justify-center animate-float-reverse border ${dark ? 'bg-[#FE7F2D]/10 border-[#FE7F2D]/20' : 'bg-white/50 border-[#FE7F2D]/20 shadow-lg'}`} style={{ animationDelay: '-1s' }}>
            <Cloud size={28} className="text-[#FE7F2D]" />
          </div>
        </ParallaxLayer>

        <div className={`absolute inset-0 ${dark ? 'opacity-[0.03]' : 'opacity-[0.04]'}`} style={{ backgroundImage: `radial-gradient(circle at 1px 1px, ${dark ? '#fff' : '#233D4D'} 1px, transparent 0)`, backgroundSize: '50px 50px' }} />

        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <TextReveal>
            <div className={`inline-flex items-center gap-3 px-6 py-3 rounded-full border-2 backdrop-blur-sm mb-10 ${dark ? 'border-[#215E61]/50 bg-[#215E61]/10' : 'border-[#FE7F2D]/30 bg-white/50'}`}>
              <span className="relative flex h-3 w-3">
                <span className="animate-ping absolute h-full w-full rounded-full bg-green-400 opacity-75"></span>
                <span className="relative rounded-full h-3 w-3 bg-green-500"></span>
              </span>
              <span className={`text-sm font-medium ${dark ? 'text-white/80' : 'text-[#233D4D]/80'}`}>Available for projects</span>
            </div>
          </TextReveal>
          
          <TextReveal delay={200}>
            <h1 className={`text-5xl md:text-7xl lg:text-8xl font-bold leading-[0.9] mb-8 ${dark ? 'text-white' : 'text-[#233D4D]'}`}>
              <span className="serif-font">Hi, I'm </span>
              <span className="script-font text-[#FE7F2D] inline-block hover:scale-110 transition-transform cursor-default">Tunde</span>
              <br />
              <span className="gradient-text serif-font">Fullstack</span>
              <br />
              <span className="serif-font">Developer</span>
            </h1>
          </TextReveal>

          <TextReveal delay={400}>
            <div className={`max-w-3xl mx-auto mb-10 p-4 rounded-2xl ${dark ? 'bg-[#1a2a2d]' : 'bg-[#233D4D]/5'}`}>
              <div className="flex items-center gap-2 mb-2">
                <div className="flex gap-1.5">
                  <span className="w-3 h-3 rounded-full bg-red-500"></span>
                  <span className="w-3 h-3 rounded-full bg-yellow-500"></span>
                  <span className="w-3 h-3 rounded-full bg-green-500"></span>
                </div>
                <span className={`text-xs mono-font ${dark ? 'text-white/40' : 'text-[#233D4D]/40'}`}>terminal</span>
              </div>
              <p className={`text-left mono-font text-sm ${dark ? 'text-white/70' : 'text-[#233D4D]/70'}`}>
                <span className="text-[#FE7F2D]">$</span> Building <span className="text-[#215E61]">scalable</span> web applications with React, Laravel & WordPress
                <span className="animate-pulse">_</span>
              </p>
            </div>
          </TextReveal>

          <TextReveal delay={600}>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
              <MagneticButton href="#work" className="group flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-[#FE7F2D] to-[#215E61] text-white rounded-full font-semibold text-lg hover:shadow-2xl hover:shadow-[#FE7F2D]/40 transition-all duration-500">
                <Sparkles size={22} />View My Work
                <ArrowRight size={22} className="group-hover:translate-x-2 transition-transform" />
              </MagneticButton>
              <MagneticButton href="#contact" className={`flex items-center gap-3 px-10 py-5 border-2 rounded-full font-semibold text-lg transition-all duration-500 ${dark ? 'border-white/30 text-white hover:bg-white hover:text-[#233D4D]' : 'border-[#233D4D]/30 text-[#233D4D] hover:bg-[#233D4D] hover:text-white'}`}>
                <Mail size={22} />Get In Touch
              </MagneticButton>
            </div>
          </TextReveal>

          <TextReveal delay={800}>
            <div className={`flex flex-wrap justify-center gap-8 md:gap-16 mt-20 pt-12 border-t ${dark ? 'border-white/10' : 'border-[#233D4D]/10'}`}>
              {stats.map((stat, i) => {
                const Icon = statIcons[i];
                return (
                  <FadeInScale key={i} delay={900 + i * 100} className="flex items-center gap-4 group cursor-default">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 group-hover:scale-110 group-hover:rotate-6 ${dark ? 'bg-[#215E61]/30' : 'bg-gradient-to-br from-[#FE7F2D]/20 to-[#215E61]/10 shadow-lg'}`}>
                      <Icon size={24} className="text-[#FE7F2D]" />
                    </div>
                    <div className="text-left">
                      <p className={`text-3xl md:text-4xl font-bold ${dark ? 'text-white' : 'text-[#233D4D]'}`}>{stat.value}</p>
                      <p className={`text-sm font-medium ${dark ? 'text-white/50' : 'text-[#233D4D]/50'}`}>{stat.label}</p>
                    </div>
                  </FadeInScale>
                );
              })}
            </div>
          </TextReveal>
        </div>

        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3">
          <span className={`text-xs uppercase tracking-widest ${dark ? 'text-white/40' : 'text-[#233D4D]/40'}`}>Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-[#FE7F2D]/50 flex justify-center pt-2">
            <div className="w-1.5 h-3 bg-[#FE7F2D] rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="work" className={`py-32 px-6 md:px-12 relative ${dark ? '' : 'bg-gradient-to-b from-transparent via-[#215E61]/5 to-transparent'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-20">
            <div>
              <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Layers size={20} />Selected Work</p></TextReveal>
              <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">Recent</span> <span className="script-font text-[#FE7F2D]">Projects</span></h2></TextReveal>
            </div>
            <TextReveal delay={200}><a href="#" className={`inline-flex items-center gap-2 font-semibold group ${dark ? 'text-white/70 hover:text-white' : 'text-[#233D4D]/70 hover:text-[#233D4D]'}`}>View All<ArrowUpRight size={20} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></a></TextReveal>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
            {projects.map((project, i) => (<ProjectCard key={i} project={project} index={i} dark={dark} />))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className={`py-32 px-6 md:px-12 ${dark ? 'bg-[#233D4D]/20' : 'bg-gradient-to-br from-[#FE7F2D]/5 via-white to-[#215E61]/5'}`}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Zap size={20} />What I Do</p></TextReveal>
            <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-6 ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">My</span> <span className="script-font text-[#FE7F2D]">Services</span></h2></TextReveal>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, i) => (<ServiceCard key={i} service={service} index={i} dark={dark} />))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-32 px-6 md:px-12" ref={skillsRef}>
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Code2 size={20} />Tech Stack</p></TextReveal>
            <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">Skills &</span> <span className="script-font text-[#FE7F2D]">Expertise</span></h2></TextReveal>
          </div>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            {skillCategories.map((cat, i) => {
              const Icon = skillCategoryIcons[cat.title] || Code2;
              return (
                <button key={i} onClick={() => setActiveSkillTab(i)} className={`flex items-center gap-3 px-6 py-3 rounded-full font-medium transition-all duration-300 ${activeSkillTab === i ? 'bg-gradient-to-r from-[#FE7F2D] to-[#215E61] text-white shadow-lg' : (dark ? 'bg-[#233D4D]/50 text-white/70 hover:bg-[#233D4D]' : 'bg-white text-[#233D4D]/70 hover:bg-[#233D4D]/10 shadow')}`}>
                  <Icon size={20} />{cat.title}
                </button>
              );
            })}
          </div>

          <div className={`max-w-3xl mx-auto p-8 rounded-3xl ${dark ? 'bg-[#233D4D]/30' : 'bg-white shadow-xl'}`}>
            {skillCategories[activeSkillTab].skills.map((skill, i) => (<SkillBar key={skill.name} skill={skill} index={i} inView={skillsInView} dark={dark} />))}
          </div>

          <TextReveal delay={500}>
            <div className="mt-20">
              <h3 className={`text-center text-xl font-semibold mb-8 ${dark ? 'text-white' : 'text-[#233D4D]'}`}>Technologies I Work With</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {Object.entries(techStack).map(([category, techs]) => (
                  <div key={category} className={`p-6 rounded-2xl ${dark ? 'bg-[#233D4D]/30' : 'bg-white shadow-lg'}`}>
                    <h4 className="text-sm uppercase tracking-wider mb-4 font-semibold text-[#FE7F2D]">{category}</h4>
                    <div className="flex flex-wrap gap-2">{techs.map(t => (<span key={t} className={`px-3 py-1 rounded-full text-xs mono-font ${dark ? 'bg-[#215E61]/30 text-white/80' : 'bg-[#215E61]/10 text-[#233D4D]'}`}>{t}</span>))}</div>
                  </div>
                ))}
              </div>
            </div>
          </TextReveal>
        </div>
      </section>

      {/* Testimonials */}
      <section className={`py-32 px-6 md:px-12 relative overflow-hidden ${dark ? 'bg-[#233D4D]/20' : 'bg-gradient-to-br from-[#215E61]/5 via-white to-[#FE7F2D]/5'}`}>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-12">
            <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Star size={20} />Testimonials</p></TextReveal>
            <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl font-bold ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">Client</span> <span className="script-font text-[#FE7F2D]">Feedback</span></h2></TextReveal>
          </div>
          
          <div className="relative h-80 md:h-64">{testimonials.map((t, i) => (<TestimonialCard key={i} testimonial={t} isActive={i === activeTesti} dark={dark} />))}</div>
          
          <div className="flex justify-center gap-4 mt-10">{testimonials.map((_, i) => (<button key={i} onClick={() => setActiveTesti(i)} className={`h-3 rounded-full transition-all duration-500 ${i === activeTesti ? 'bg-gradient-to-r from-[#FE7F2D] to-[#215E61] w-10' : (dark ? 'bg-white/20 w-3' : 'bg-[#233D4D]/20 w-3')}`} />))}</div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 px-6 md:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div>
              <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Heart size={20} />About Me</p></TextReveal>
              <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl font-bold mb-10 ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">Passionate</span><br /><span className="script-font text-[#FE7F2D]">Problem Solver</span></h2></TextReveal>
              <TextReveal delay={200}><p className={`text-lg leading-relaxed mb-6 ${dark ? 'text-white/70' : 'text-[#233D4D]/70'}`}>I'm a Fullstack Developer based in Lagos, Nigeria, passionate about creating <span className="script-font text-xl text-[#FE7F2D]">scalable</span> web applications. From React frontends to Laravel backends and WordPress sites, I deliver end-to-end solutions.</p></TextReveal>
              <TextReveal delay={300}><p className={`text-lg leading-relaxed mb-10 ${dark ? 'text-white/70' : 'text-[#233D4D]/70'}`}>I specialize in React, Laravel, Node.js, and WordPress. Available for <span className="script-font text-xl text-[#215E61]">remote work globally</span> - let's build something amazing together.</p></TextReveal>
              <TextReveal delay={400}><div className="flex flex-wrap gap-4">{[{ icon: MapPin, text: 'Lagos, Nigeria' }, { icon: Globe, text: 'Available Globally' }, { icon: Coffee, text: 'Coffee Powered' }].map((item, i) => (<span key={i} className={`inline-flex items-center gap-3 px-5 py-3 rounded-full text-sm font-medium ${dark ? 'bg-[#215E61]/30 text-white/80' : 'bg-white text-[#233D4D] shadow-lg border border-[#215E61]/10'}`}><item.icon size={18} className="text-[#FE7F2D]" />{item.text}</span>))}</div></TextReveal>
            </div>
            
            <FadeInScale delay={300}>
              <div className="relative">
                <div className={`aspect-square rounded-3xl overflow-hidden animate-pulse-glow relative ${dark ? 'bg-gradient-to-br from-[#233D4D] to-[#215E61]/50' : 'bg-gradient-to-br from-[#FE7F2D]/10 to-[#215E61]/10 shadow-2xl'}`}>
                  <div className={`absolute inset-0 ${dark ? 'opacity-10' : 'opacity-5'}`} style={{ backgroundImage: `radial-gradient(circle at 2px 2px, ${dark ? '#fff' : '#233D4D'} 1px, transparent 0)`, backgroundSize: '30px 30px' }} />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center">
                      <div className="w-48 h-48 mx-auto rounded-full bg-gradient-to-br from-[#FE7F2D] to-[#215E61] flex items-center justify-center mb-8 animate-pulse-glow shadow-2xl animate-border-dance">
                        <span className="text-7xl font-bold text-white serif-font">TD</span>
                      </div>
                      <p className={`text-xl font-semibold ${dark ? 'text-white' : 'text-[#233D4D]'}`}>Tunde Dev</p>
                      <p className={`text-sm mono-font ${dark ? 'text-white/50' : 'text-[#233D4D]/50'}`}>Fullstack Developer</p>
                    </div>
                  </div>
                </div>
                <div className="absolute -top-6 -right-6 w-28 h-28 border-4 border-[#FE7F2D]/30 rounded-3xl animate-float" />
                <div className="absolute -bottom-6 -left-6 w-36 h-36 border-4 border-[#215E61]/30 rounded-3xl animate-float-reverse" style={{ animationDelay: '-2s' }} />
              </div>
            </FadeInScale>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className={`py-32 px-6 md:px-12 ${dark ? 'bg-[#233D4D]/20' : 'bg-gradient-to-br from-[#FE7F2D]/5 via-white to-[#215E61]/5'}`}>
        <div className="max-w-4xl mx-auto text-center">
          <TextReveal><p className="inline-flex items-center gap-3 text-sm uppercase tracking-[0.2em] mb-6 font-semibold text-[#FE7F2D]"><Mail size={20} />Get In Touch</p></TextReveal>
          <TextReveal delay={100}><h2 className={`text-4xl md:text-6xl lg:text-7xl font-bold mb-10 ${dark ? 'text-white' : 'text-[#233D4D]'}`}><span className="serif-font">Let's Build</span><br /><span className="script-font text-[#FE7F2D]">Together</span></h2></TextReveal>
          <TextReveal delay={200}><p className={`text-lg md:text-xl mb-14 max-w-2xl mx-auto ${dark ? 'text-white/60' : 'text-[#233D4D]/60'}`}>Have a project in mind? Let's create something <span className="script-font text-2xl text-[#FE7F2D]">exceptional</span> together.</p></TextReveal>
          
          <TextReveal delay={300}>
            <MagneticButton href="mailto:hello@devtunde.com" className={`inline-flex items-center gap-5 text-2xl md:text-4xl font-bold group ${dark ? 'text-white hover:text-[#FE7F2D]' : 'text-[#233D4D] hover:text-[#FE7F2D]'}`}>
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FE7F2D] to-[#215E61] flex items-center justify-center group-hover:scale-110 group-hover:rotate-6 transition-all duration-500 shadow-lg">
                <Mail size={32} className="text-white" />
              </div>
              hello@devtunde.com
              <ArrowUpRight size={36} className="group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
            </MagneticButton>
          </TextReveal>
          
          <TextReveal delay={400}>
            <div className="flex justify-center gap-5 mt-20">
              {[
                { Icon: Github, url: 'https://github.com/teebabs521', label: 'GitHub' },
                { Icon: Linkedin, url: 'https://linkedin.com/in/tundeibrahim004', label: 'LinkedIn' },
                { Icon: X, url: 'https://x.com/TeeJayIbrahim', label: 'X' }
              ].map((social, i) => (
                <a key={i} href={social.url} target="_blank" rel="noopener noreferrer" className={`w-14 h-14 rounded-2xl border-2 flex items-center justify-center transition-all duration-500 hover:scale-110 hover:rotate-6 ${dark ? 'bg-[#215E61]/30 border-[#215E61]/50 text-white/70 hover:bg-[#FE7F2D] hover:border-[#FE7F2D] hover:text-white' : 'bg-white border-[#215E61]/20 text-[#233D4D]/70 hover:bg-[#FE7F2D] hover:border-[#FE7F2D] hover:text-white shadow-lg'}`} aria-label={social.label}>
                  <social.Icon size={24} />
                </a>
              ))}
            </div>
          </TextReveal>
        </div>
      </section>

      {/* Footer */}
      <footer className={`py-12 px-6 md:px-12 border-t ${dark ? 'border-white/10 bg-[#0D1B1E]' : 'border-[#233D4D]/10 bg-white'}`}>
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FE7F2D] to-[#215E61] flex items-center justify-center">
              <Terminal size={20} className="text-white" />
            </div>
            <span className={`text-sm ${dark ? 'text-white/50' : 'text-[#233D4D]/50'}`}>© 2026 Tunde Dev. </span>
          </div>
          <p className={`text-sm flex items-center gap-2 mono-font ${dark ? 'text-white/50' : 'text-[#233D4D]/50'}`}><Code2 size={16} />Built with React & Tailwind</p>
        </div>
      </footer>
    </div>
  );
}
