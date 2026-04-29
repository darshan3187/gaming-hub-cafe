import { useState, useEffect } from 'react';
import { 
  Gamepad2, 
  Coffee, 
  MapPin, 
  Clock, 
  Phone, 
  Monitor, 
  Users, 
  ChevronRight,
  Menu,
  X
} from 'lucide-react';

const Instagram = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    aria-hidden="true"
  >
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
);

const Twitter = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    aria-hidden="true"
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/>
  </svg>
);

const Facebook = ({ className }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width="24" 
    height="24" 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
    aria-hidden="true"
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);

const SocialIcon = ({ href, label, children }) => (
  <a 
    href={href} 
    target="_blank" 
    rel="noopener noreferrer" 
    className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-primary hover:bg-primary hover:text-dark transition-all duration-500 transform hover:-translate-y-1 focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 min-h-[44px]"
    aria-label={label}
  >
    {children}
  </a>
);

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMobileMenuOpen]);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);
      
      // Calculate scroll progress with safety check for division by zero
      const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setScrollProgress(scrolled);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // Initialize on mount
    
    // Scroll Spy Logic
    const sections = ['home', 'about', 'services', 'location', 'gallery'];
    const observerOptions = {
      root: null,
      rootMargin: '-20% 0px -70% 0px',
      threshold: 0
    };

    const observerCallback = (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.id) {
          setActiveSection(entry.target.id);
        }
      });
    };

    const observer = new IntersectionObserver(observerCallback, observerOptions);
    
    // Observe all sections
    sections.forEach(id => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    // Reveal on scroll logic
    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
        }
      });
    }, { threshold: 0.1 });

    const revealElements = document.querySelectorAll('.reveal-on-scroll');
    revealElements.forEach(el => revealObserver.observe(el));

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Location', href: '#location' },
    { name: 'Gallery', href: '#gallery' },
  ];

  return (
    <nav 
      className={`fixed top-0 left-0 w-full transition-all duration-500 ease-out ${
        isMobileMenuOpen ? 'h-screen z-[1000] bg-dark' : 'h-auto z-[100] '
      } ${
        isScrolled && !isMobileMenuOpen
          ? 'bg-dark/95 backdrop-blur-xl py-4 border-b border-white/5 shadow-2xl shadow-primary/5' 
          : isMobileMenuOpen ? 'py-4' : 'bg-transparent py-10'
      }`}
      role="navigation"
      aria-label="Main Navigation"
    >
      {/* Scroll Progress Bar */}
      <div 
        className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent transition-all duration-150 ease-out z-[1010]"
        style={{ width: `${scrollProgress}%` }}
      />

      {/* Nav Header Content */}
      <div className="relative z-[1020] max-w-[1440px] mx-auto px-[var(--spacing-container)] flex justify-between items-center">
        {/* Logo */}
        <a 
          href="#home" 
          className="flex items-center gap-3 group focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-4 rounded-lg px-2 py-1"
          onClick={() => {
            setActiveSection('home');
            setIsMobileMenuOpen(false);
          }}
        >
          <div className="relative">
            <Gamepad2 className="text-primary w-9 h-9 group-hover:rotate-[15deg] transition-transform duration-500" aria-hidden="true" />
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full scale-0 group-hover:scale-150 transition-transform duration-500" />
          </div>
          <span className="font-orbitron font-black text-xl md:text-2xl tracking-tighter text-white flex flex-col leading-none">
            <span className="text-primary">GAMING HUB</span>
            <span className="text-[10px] tracking-[0.6em] text-white/50 -mt-1">AND CAFE</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-2">
          <div className="flex items-center bg-white/5 backdrop-blur-md rounded-full px-2 py-1 border border-white/10 mr-6">
            {navLinks.map((link) => {
              const sectionId = link.href.replace('#', '') || 'home';
              const isActive = activeSection === sectionId;
              
              return (
                <a 
                  key={link.name} 
                  href={link.href} 
                  className={`relative text-xs font-bold tracking-widest px-6 py-3 transition-all duration-300 rounded-full flex items-center min-h-[44px] ${
                    isActive ? 'text-primary' : 'text-gray-400 hover:text-white'
                  }`}
                  onClick={() => setActiveSection(sectionId)}
                >
                  {isActive && (
                    <span className="absolute inset-0 bg-primary/10 rounded-full border border-primary/20" />
                  )}
                  <span className="relative">{link.name.toUpperCase()}</span>
                </a>
              );
            })}
          </div>
          
          <a 
            href="#location"
            className="group relative px-8 py-3.5 rounded-full font-black text-xs tracking-widest transition-all overflow-hidden bg-white text-dark hover:text-white"
          >
            <span className="relative z-10">VISIT US</span>
            <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
          </a>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={`lg:hidden p-3 rounded-2xl transition-all duration-300 border ${
            isMobileMenuOpen ? 'bg-primary text-dark border-primary' : 'bg-white/5 text-white border-white/10 hover:bg-white/10'
          } min-h-[44px] min-w-[44px] flex items-center justify-center`} 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {isMobileMenuOpen ? <X size={24} strokeWidth={3} /> : <Menu size={24} strokeWidth={3} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 z-[1005] bg-dark transition-all duration-500 ease-in-out overflow-y-auto ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
      >
        <div className="min-h-full flex flex-col justify-center items-center p-8 py-24 gap-8">
          {navLinks.map((link, index) => {
            const sectionId = link.href.replace('#', '') || 'home';
            const isActive = activeSection === sectionId;
            
            return (
              <a 
                key={link.name} 
                href={link.href} 
                className={`text-4xl font-black tracking-tighter transition-all duration-500 transform ${
                  isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                } ${isActive ? 'text-primary scale-110' : 'text-white/40 hover:text-white hover:scale-105'}`}
                style={{ transitionDelay: `${index * 100}ms` }}
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  setActiveSection(sectionId);
                }}
              >
                {link.name.toUpperCase()}
              </a>
            );
          })}
          
          <a 
            href="#location"
            className={`w-full max-w-xs bg-primary text-dark py-5 rounded-2xl font-black text-center text-lg shadow-2xl shadow-primary/20 transition-all duration-500 transform ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
            }`}
            style={{ transitionDelay: `${navLinks.length * 100}ms` }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            VISIT US
          </a>
        </div>
        
        {/* Mobile Menu Socials */}
        <div className={`p-8 border-t border-white/5 flex justify-center gap-6 transition-all duration-500 delay-500 ${
          isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-primary"><Instagram className="w-5 h-5" /></a>
          <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-primary"><Twitter className="w-5 h-5" /></a>
          <a href="#" className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center text-white/50 hover:text-primary"><Facebook className="w-5 h-5" /></a>
        </div>
      </div>
    </nav>
  );
};


const Hero = () => (
  <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black">
    <div className="absolute inset-0 z-0">
      <picture>
        <source srcSet="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000" type="image/webp" />
        <img 
          src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2000" 
          alt="Gaming Hub Interior" 
          className="w-full h-full object-cover opacity-30 scale-105 animate-pulse-slow aspect-video"
          loading="eager"
        />
      </picture>
      <div className="absolute inset-0 bg-gradient-to-b from-dark/10 via-dark/70 to-dark" />
      {/* Decorative Glows */}
      <div className="absolute top-1/4 -left-20 w-[clamp(15rem,50vw,30rem)] h-[clamp(15rem,50vw,30rem)] bg-primary/10 blur-[150px] rounded-full animate-pulse" />
      <div className="absolute bottom-1/4 -right-20 w-[clamp(15rem,50vw,30rem)] h-[clamp(15rem,50vw,30rem)] bg-secondary/10 blur-[150px] rounded-full animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
    
    <div className="grain-overlay" />
    
    <div className="relative z-10 text-center px-[var(--spacing-container)] max-w-[1280px] w-full reveal-on-scroll flex flex-col items-center">
      <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full glass border-white/10 text-primary text-[10px] md:text-xs font-bold tracking-[0.4em] mb-12 animate-float uppercase shadow-2xl min-h-[44px]">
        <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
        Ahmedabad's Premier Gaming Destination
      </div>
      
      <h1 className="font-playfair text-[var(--text-h1)] font-medium mb-12 leading-[1.1] md:leading-[0.9] tracking-tight">
        Level up your <br className="hidden sm:block" />
        <span className="relative inline-block mt-4 md:mt-8">
          <span className="italic text-transparent bg-clip-text bg-gradient-to-r from-primary via-secondary to-accent text-glow-strong pb-4 block">experience</span>
          <div className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-30" />
        </span>
      </h1>
      
      <p className="text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed font-light tracking-wide text-[var(--text-body)] md:text-2xl">
        Where cutting-edge technology meets <span className="text-white font-medium">gourmet comfort</span>. <br className="hidden md:block" /> The ultimate hub for competitive gamers and food enthusiasts.
      </p>
      
      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full sm:w-auto px-4 sm:px-0">
        <a 
          href="#location" 
          className="group relative w-full sm:w-auto overflow-hidden bg-white text-dark px-14 py-4 rounded-2xl font-bold text-lg transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,242,255,0.4)] min-h-[44px] flex items-center justify-center"
        >
          <span className="relative z-10">BOOK A SLOT</span>
          <div className="absolute inset-0 bg-primary translate-y-full group-hover:translate-y-0 transition-transform duration-500" />
        </a>
        <a 
          href="#services" 
          className="w-full sm:w-auto glass px-14 py-4 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all duration-500 border-white/20 hover:border-white/40 shadow-xl min-h-[44px] flex items-center justify-center"
        >
          EXPLORE MENU
        </a>
      </div>
    </div>

    <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-30 pointer-events-none">
      <span className="text-[10px] font-bold tracking-[0.5em] uppercase text-gray-500">Scroll</span>
      <div className="w-px h-12 bg-gradient-to-b from-primary via-white/20 to-transparent" />
    </div>
  </section>
);

const About = () => (
  <section id="about" className="py-[var(--spacing-section)] px-[var(--spacing-container)] relative bg-gaming-gradient overflow-hidden">
    {/* Background Decorative Element */}
    <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2 hidden md:block" aria-hidden="true" />
    
    <div className="max-w-[1280px] mx-auto grid lg:grid-cols-12 gap-16 md:gap-24 items-center">
      <div className="lg:col-span-6 relative order-2 lg:order-1 reveal-on-scroll">
        <div className="absolute -top-12 -left-12 w-64 h-64 bg-primary/20 blur-[120px] rounded-full" />
        <div className="absolute -bottom-12 -right-12 w-64 h-64 bg-secondary/20 blur-[120px] rounded-full" />
        
        <div className="relative z-10 glass p-4 rounded-[2rem] sm:rounded-[3rem] neon-border group">
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 rounded-[2rem] sm:rounded-[3rem]" />
          <picture>
            <source srcSet="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" type="image/webp" />
            <img 
              src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=1200" 
              alt="Pro gaming setup at Gaming Hub & Cafe" 
              className="rounded-[1.5rem] sm:rounded-[2.5rem] w-full aspect-[4/3] object-cover shadow-2xl relative z-10 grayscale-[50%] group-hover:grayscale-0 transition-all duration-700"
              loading="lazy"
            />
          </picture>
          {/* Floating badge */}
          <div className="absolute -bottom-4 -right-4 sm:-bottom-8 sm:-right-8 glass p-4 sm:p-6 rounded-2xl border-primary/30 shadow-2xl z-20 animate-float">
            <div className="text-primary font-orbitron font-black text-xl sm:text-2xl">EST. 2024</div>
            <div className="text-[10px] tracking-[0.3em] uppercase text-gray-400 font-bold">Ahmedabad</div>
          </div>
        </div>
      </div>
      
      <div className="lg:col-span-6 order-1 lg:order-2 text-center md:text-left reveal-on-scroll">
        <div className="inline-block text-primary text-xs font-bold tracking-[0.5em] uppercase mb-6">Discovery</div>
        <h2 className="font-playfair text-[var(--text-h2)] font-medium mb-12 italic leading-tight">
          The Hub <span className="text-primary not-italic font-inter font-black text-sm md:text-base tracking-[0.5em] uppercase align-middle md:ml-8 block md:inline mt-6 md:mt-0">Legacy</span>
        </h2>
        <div className="space-y-10 text-gray-400 leading-relaxed font-light text-[var(--text-body)] md:text-xl">
          <p className="relative">
            <span className="absolute -left-8 top-0 text-6xl text-primary/10 font-serif hidden md:block">"</span>
            Founded in the heart of Ahmedabad, <span className="text-white font-medium">Gaming Hub & Cafe</span> was born from a passion for creating a space where gaming is more than just a hobby—it's a shared experience.
          </p>
          <p>
            We've curated the perfect environment combining <span className="text-white/80 underline decoration-primary/50 underline-offset-8">high-performance hardware</span> with a chill, social vibe. Whether you're a pro looking to grind or a casual player wanting to relax with friends.
          </p>
          <div className="grid grid-cols-2 gap-8 sm:gap-12 pt-10">
            <div className="relative group">
              <div className="text-4xl sm:text-6xl font-bold text-primary mb-3 font-orbitron group-hover:scale-105 transition-transform duration-500">20+</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-gray-500 font-black">Pro Stations</div>
              <div className="w-12 h-1 bg-primary/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>
            <div className="relative group">
              <div className="text-4xl sm:text-6xl font-bold text-secondary mb-3 font-orbitron group-hover:scale-105 transition-transform duration-500">4.8★</div>
              <div className="text-[10px] sm:text-xs uppercase tracking-[0.3em] text-gray-500 font-black">Member Rating</div>
              <div className="w-12 h-1 bg-secondary/20 mt-4 group-hover:w-full transition-all duration-500" />
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

const ServiceCard = ({ icon: Icon, title, desc, price }) => (
  <div className="glass p-[var(--spacing-card)] rounded-[2rem] sm:rounded-[2.5rem] neon-border group transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/5 flex flex-col items-center text-center md:items-start md:text-left h-full">
    <div className="w-16 h-16 rounded-3xl bg-primary/10 flex items-center justify-center mb-8 group-hover:bg-primary group-hover:text-dark transition-all duration-500 group-hover:scale-110 shadow-inner min-h-[44px]" aria-hidden="true">
      <Icon className="w-8 h-8" />
    </div>
    <h3 className="font-playfair text-[var(--text-h3)] font-semibold mb-5 tracking-tight">{title}</h3>
    <p className="text-gray-400 mb-8 leading-relaxed font-light text-[var(--text-body)] md:text-lg">{desc}</p>
    <div className="mt-auto pt-6 border-t border-white/5 w-full flex justify-between items-center">
      <span className="text-xs font-bold text-primary tracking-[0.2em] uppercase">{price}</span>
      <div className="min-h-[44px] flex items-center">
        <ChevronRight className="text-white/20 group-hover:text-primary group-hover:translate-x-2 transition-all" size={20} />
      </div>
    </div>
  </div>
);

const Services = () => (
  <section id="services" className="py-[var(--spacing-section)] px-[var(--spacing-container)] bg-dark/50 relative overflow-hidden">
    <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-white/5 to-transparent -rotate-6" />
    
    <div className="max-w-[1280px] mx-auto text-center mb-24 reveal-on-scroll">
      <div className="inline-block text-primary text-xs font-bold tracking-[0.5em] uppercase mb-6">Expertise</div>
      <h2 className="font-playfair text-[var(--text-h2)] font-medium mb-10 italic">
        Premium <span className="text-primary not-italic font-inter font-black text-sm md:text-base tracking-[0.5em] uppercase align-middle md:ml-8 block md:inline mt-6 md:mt-0">Offerings</span>
      </h2>
      <p className="text-gray-400 max-w-3xl mx-auto font-light text-[var(--text-body)] md:text-2xl leading-relaxed">Elevate your game with our state-of-the-art facilities and gourmet kitchen.</p>
    </div>
    
    <div className="max-w-[1280px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-10 md:gap-16 reveal-on-scroll">
      <ServiceCard 
        icon={Monitor}
        title="Pro Gaming Zone"
        desc="Equipped with RTX 40 series cards, 240Hz monitors, and mechanical peripherals for zero-lag performance."
        price="Starting at ₹100/hr"
      />
      <div className="md:translate-y-12">
        <ServiceCard 
          icon={Coffee}
          title="Gourmet Cafe"
          desc="Expertly brewed specialty coffees, thick shakes, and high-energy snacks to keep you in the zone."
          price="Fresh Daily"
        />
      </div>
      <ServiceCard 
        icon={Users}
        title="Squad Rooms"
        desc="Private gaming suites for teams and tournaments with dedicated high-speed fiber internet."
        price="By Reservation"
      />
    </div>
  </section>
);

const Location = () => (
  <section id="location" className="py-[var(--spacing-section)] px-[var(--spacing-container)] relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto grid md:grid-cols-2 gap-10 md:gap-20 items-stretch">
      <div className="glass p-8 sm:p-12 md:p-16 rounded-[2rem] sm:rounded-[3rem] neon-border flex flex-col justify-between reveal-on-scroll order-2 md:order-1">
        <div>
          <h2 className="font-playfair text-[var(--text-h2)] font-medium mb-12 italic text-center md:text-left leading-tight">
            Visit the <span className="text-primary not-italic font-inter font-black text-sm md:text-base tracking-[0.5em] uppercase align-middle md:ml-8 block md:inline mt-6 md:mt-0">Hub</span>
          </h2>
          <div className="space-y-12">
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-500 shadow-inner min-h-[44px]" aria-hidden="true">
                <MapPin className="text-primary w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="font-bold text-xs tracking-[0.3em] text-gray-500 uppercase">Address</div>
                <div className="text-gray-300 text-base sm:text-lg max-w-xs leading-relaxed font-light">FF-119, Shivalik Platinum, Judges Bunglow Rd, Bodakdev, Ahmedabad, 380015</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-500 shadow-inner min-h-[44px]" aria-hidden="true">
                <Clock className="text-primary w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="font-bold text-xs tracking-[0.3em] text-gray-500 uppercase">Hours</div>
                <div className="text-gray-300 text-base sm:text-lg leading-relaxed font-light">Mon - Sun: 10:00 AM - 12:00 AM</div>
              </div>
            </div>
            
            <div className="flex flex-col sm:flex-row items-center sm:items-start text-center sm:text-left gap-6 group">
              <div className="w-16 h-16 rounded-2xl bg-white/5 flex items-center justify-center shrink-0 group-hover:bg-primary/20 transition-colors duration-500 shadow-inner min-h-[44px]" aria-hidden="true">
                <Phone className="text-primary w-6 h-6" />
              </div>
              <div className="space-y-2">
                <div className="font-bold text-xs tracking-[0.3em] text-gray-500 uppercase">Contact</div>
                <a href="tel:+918200277152" className="text-gray-300 text-base sm:text-lg leading-relaxed font-light hover:text-primary transition-colors">+91 8200277152</a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-14 flex justify-center md:justify-start">
          <a 
            href="https://maps.google.com/?q=Gaming+Hub+&+Cafe+Shivalik+Platinum+Ahmedabad" 
            target="_blank" 
            rel="noopener noreferrer"
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 bg-white text-dark px-10 py-5 rounded-2xl font-bold text-lg hover:shadow-2xl hover:shadow-primary/30 transition-all focus-visible:outline-2 focus-visible:outline-primary focus-visible:outline-offset-8 min-h-[44px]"
          >
            GET DIRECTIONS <ChevronRight className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
      
      <div className="reveal-on-scroll order-1 md:order-2">
        <div className="video-wrap h-full min-h-[400px]">
          <iframe 
            title="Gaming Hub & Cafe Location on Google Maps"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.696131102758!2d72.51651947596006!3d23.035191615822363!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e9b7fd2eab62f%3A0xd1a90b9e850f3d19!2sGaming%20Hub%20%26%20Cafe!5e0!3m2!1sen!2sin!4v1714328731234!5m2!1sen!2sin" 
            style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
            allowFullScreen="" 
            loading="lazy"
          />
        </div>
      </div>
    </div>
  </section>
);


const Gallery = () => {
  const images = [
    "https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=800",
    "https://images.unsplash.com/photo-1511914265872-c40672604a80?q=80&w=800",
    "https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800",
    "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=800"
  ];

  return (
    <section id="gallery" className="py-[var(--spacing-section)] px-[var(--spacing-container)] bg-dark/30 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_50%,rgba(0,242,255,0.05),transparent_70%)]" aria-hidden="true" />
      
      <div className="max-w-[1280px] mx-auto text-center mb-24 reveal-on-scroll">
        <div className="inline-block text-primary text-xs font-bold tracking-[0.5em] uppercase mb-6">Gallery</div>
        <h2 className="font-playfair text-[var(--text-h2)] font-medium mb-10 italic leading-tight">
          Inside the <span className="text-primary not-italic font-inter font-black text-sm md:text-base tracking-[0.5em] uppercase align-middle md:ml-8 block md:inline mt-6 md:mt-0">Hub</span>
        </h2>
        <p className="text-gray-400 font-light text-[var(--text-body)] md:text-2xl max-w-3xl mx-auto leading-relaxed">Glimpses of the gaming lifestyle at Ahmedabad's #1 hub.</p>
      </div>
      
      <div className="max-w-[1280px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 reveal-on-scroll">
        <div className="md:col-span-8 aspect-video glass rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl">
          <picture>
            <source srcSet="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200" type="image/webp" />
            <img 
              src="https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=1200" 
              alt="Intense gaming action" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
              loading="lazy"
            />
          </picture>
        </div>
        <div className="md:col-span-4 aspect-square glass rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl">
          <picture>
            <source srcSet="https://images.unsplash.com/photo-1511914265872-c40672604a80?q=80&w=800" type="image/webp" />
            <img 
              src="https://images.unsplash.com/photo-1511914265872-c40672604a80?q=80&w=800" 
              alt="Custom gaming setup" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
              loading="lazy"
            />
          </picture>
        </div>
        <div className="md:col-span-4 aspect-square glass rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl">
          <picture>
            <source srcSet="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800" type="image/webp" />
            <img 
              src="https://images.unsplash.com/photo-1593305841991-05c297ba4575?q=80&w=800" 
              alt="Pro monitors and gear" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
              loading="lazy"
            />
          </picture>
        </div>
        <div className="md:col-span-8 aspect-video glass rounded-[1.5rem] sm:rounded-[3rem] overflow-hidden group shadow-2xl">
          <picture>
            <source srcSet="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200" type="image/webp" />
            <img 
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?q=80&w=1200" 
              alt="Specialty cafe area" 
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 transform group-hover:scale-105"
              loading="lazy"
            />
          </picture>
        </div>
      </div>
    </section>
  );
};

const Footer = () => (
  <footer className="py-[var(--spacing-section)] px-[var(--spacing-container)] bg-black border-t border-white/5 relative overflow-hidden">
    <div className="max-w-[1280px] mx-auto grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-16 md:gap-24 relative z-10">
      <div className="space-y-10 reveal-on-scroll">
        <a href="#" className="flex items-center gap-3 group min-h-[44px]">
          <Gamepad2 className="text-primary w-10 h-10 group-hover:scale-110 transition-transform duration-300" aria-hidden="true" />
          <span className="font-orbitron font-bold text-2xl tracking-wider text-white">GAMING HUB <span className="text-primary">&</span> CAFE</span>
        </a>
        <p className="text-gray-400 leading-relaxed font-light text-[var(--text-body)] md:text-lg">
          The ultimate synergy of competitive gaming and gourmet comfort. Join our community and experience gaming like never before.
        </p>
        <div className="flex gap-6">
          <SocialIcon href="#" label="Follow us on Instagram"><Instagram className="w-6 h-6" /></SocialIcon>
          <SocialIcon href="#" label="Follow us on Twitter"><Twitter className="w-6 h-6" /></SocialIcon>
          <SocialIcon href="#" label="Follow us on Facebook"><Facebook className="w-6 h-6" /></SocialIcon>
        </div>
      </div>
      
      <div className="reveal-on-scroll">
        <h4 className="font-orbitron font-bold text-white tracking-[0.3em] uppercase mb-10 text-sm">Quick Links</h4>
        <div className="flex flex-col gap-6">
          {['Home', 'About', 'Services', 'Location'].map((item) => (
            <a key={item} href={`#${item.toLowerCase()}`} className="text-gray-400 hover:text-primary transition-colors tracking-widest text-sm flex items-center min-h-[44px]">
              {item.toUpperCase()}
            </a>
          ))}
        </div>
      </div>
      
      <div className="reveal-on-scroll">
        <h4 className="font-orbitron font-bold text-white tracking-[0.3em] uppercase mb-10 text-sm">Join the Elite</h4>
        <p className="text-gray-400 mb-8 font-light text-[var(--text-body)]">Get exclusive updates on tournaments and new menu arrivals.</p>
        <form className="flex flex-col gap-4">
          <input 
            type="email" 
            placeholder="Enter your email" 
            className="w-full bg-white/5 border border-white/10 rounded-xl px-6 py-4 focus:outline-none focus:border-primary transition-all text-white min-h-[44px] text-[16px]"
            aria-label="Newsletter email"
          />
          <button className="w-full bg-white text-dark py-4 rounded-xl font-bold hover:bg-primary transition-all min-h-[44px] text-[0.9rem]">
            SUBSCRIBE
          </button>
        </form>
      </div>
    </div>
    
    <div className="max-w-[1280px] mx-auto mt-24 pt-10 border-t border-white/5 text-center reveal-on-scroll">
      <p className="text-gray-500 text-[10px] md:text-xs tracking-[0.4em] uppercase font-bold">
        &copy; 2024 GAMING HUB & CAFE. ALL RIGHTS RESERVED.
      </p>
    </div>
  </footer>
);

export default function App() {
  return (
    <div className="bg-dark text-white min-h-screen selection:bg-primary selection:text-dark">
      <Navbar />
      <Hero />
      <div className="divider" />
      <About />
      <div className="divider" />
      <Services />
      <div className="divider" />
      <Location />
      <div className="divider" />
      <Gallery />
      <Footer />
    </div>
  );
}
