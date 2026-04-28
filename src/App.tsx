import { motion, AnimatePresence } from 'motion/react';
import { Phone, MapPin, Menu, X, Clock, Facebook } from 'lucide-react';
import { useEffect, useState } from 'react';

// --- Types & Configuration ---
type NavLink = { name: string; href: string };
const NAV_LINKS: NavLink[] = [
  { name: 'La Brasserie', href: '#brasserie' },
  { name: 'Nos Services', href: '#services' },
  { name: 'Horaires & Contact', href: '#contact' },
];

const SERVICES_DATA = [
  {
    id: '01',
    title: 'Le Bar',
    desc: "Cafés torréfiés, bières pression, vaste carte de spiritueux et de vins. L'âme du lieu pour refaire le monde.",
    img: "https://images.unsplash.com/photo-1509042239860-f550ce710b93?q=80&w=800&auto=format&fit=crop",
    alt: "Tireuse à bière au comptoir et ambiance bar"
  },
  {
    id: '02',
    title: 'La Brasserie',
    desc: "Une ardoise qui change selon le marché. Plats traditionnels, viandes de qualité et service rapide pour le déjeuner.",
    img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=800&auto=format&fit=crop",
    alt: "Plat de brasserie en restauration"
  },
  {
    id: '03',
    title: 'Tabac & Jeux',
    desc: "Presse du jour, espace buraliste complet, point de jeux FDJ, paris PMU et services Compte Nickel.",
    img: "https://images.unsplash.com/photo-1504712598893-24159a89200e?q=80&w=800&auto=format&fit=crop",
    alt: "Presse et kiosque de jeux"
  }
];

// --- Composants Réutilisables ---

// Séparateur losange élégant
const Diamond = ({ className = "" }: { className?: string }) => (
  <svg aria-hidden="true" width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg" className={`text-pub-gold shrink-0 ${className}`}>
    <path d="M4 0L8 4L4 8L0 4L4 0Z" fill="currentColor" />
  </svg>
);

// Animations Standardisées
const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success'>('idle');

  const handleReservationSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormStatus('submitting');
    // Simulation of a realistic network request for a production ready frontend
    setTimeout(() => {
      setFormStatus('success');
    }, 1500);
  };

  // Gestion du scroll pour la navbar et verrouillage du scroll au menu mobile
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileMenuOpen]);

  return (
    <>
      {/* HEADER & NAVIGATION (Production Ready) */}
      <motion.header 
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
          scrolled ? 'bg-pub-bg/95 backdrop-blur-md border-b border-pub-gold/10 pb-4 pt-4' : 'bg-transparent border-transparent pt-6 pb-6'
        }`}
      >
        <nav aria-label="Navigation Principale" className="max-w-[1400px] mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Logo */}
          <div className="w-auto lg:flex-1 flex items-center">
            <a href="#" aria-label="Retour à l'accueil" className="font-display text-2xl lg:text-3xl text-pub-text tracking-wider hover:text-pub-gold transition-colors whitespace-nowrap">
              Le Chartreux
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex lg:flex-auto justify-center gap-6 xl:gap-8 text-xs tracking-[0.2em] uppercase text-pub-muted">
            {NAV_LINKS.map(link => (
              <a key={link.href} href={link.href} className="hover:text-pub-gold transition-colors py-2 whitespace-nowrap">
                {link.name}
              </a>
            ))}
          </div>
          
          {/* CTA & Mobile Toggle */}
          <div className="w-auto lg:flex-1 flex justify-end items-center gap-4">
            <a 
              href="tel:0169345987"
              aria-label="Appeler Le Chartreux au 01 69 34 59 87"
              className="hidden md:flex items-center gap-2 border border-pub-gold/30 hover:border-pub-gold px-5 py-2.5 rounded-none text-pub-gold text-xs uppercase tracking-[0.1em] transition-all duration-300 hover:bg-pub-gold hover:text-pub-bg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold focus-visible:ring-offset-2 focus-visible:ring-offset-pub-bg"
            >
              <Diamond />
              <span>Réserver</span>
            </a>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-pub-text hover:text-pub-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold"
              aria-expanded={isMobileMenuOpen}
              aria-label={isMobileMenuOpen ? "Fermer le menu" : "Ouvrir le menu"}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* MOBILE MENU OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-pub-bg flex flex-col pt-32 px-6 pb-12 lg:hidden overflow-y-auto"
            onClick={(e) => {
              if (e.target === e.currentTarget) setIsMobileMenuOpen(false);
            }}
          >
            <nav aria-label="Navigation Mobile" className="flex flex-col gap-8 mb-auto items-center text-center">
               {NAV_LINKS.map(link => (
                  <a 
                    key={link.href} 
                    href={link.href} 
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="font-display text-4xl text-pub-text hover:text-pub-gold transition-colors"
                  >
                    {link.name}
                  </a>
               ))}
               <div className="w-12 h-px bg-pub-gold/30 my-4" />
               <a 
                  href="tel:0169345987"
                  className="flex items-center gap-3 text-pub-gold border border-pub-gold/30 px-8 py-4 uppercase tracking-[0.2em] text-sm hover:bg-pub-gold hover:text-pub-bg transition-colors"
               >
                  <Phone size={18} /> Appel Direct
               </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      <main id="main-content">
        
        {/* === HERO SECTION === */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0 bg-pub-bg z-0" />
          <motion.div 
            initial={{ scale: 1.05, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute inset-0 z-10"
          >
            <img 
              src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=2000&auto=format&fit=crop" 
              alt="Décor chaleureux et comptoir du bar" 
              className="w-full h-full object-cover"
              width="2000"
              height="1333"
              fetchPriority="high"
            />
          </motion.div>
          
          <div className="absolute inset-0 bg-black/70 z-10" />

          <div className="relative z-20 text-center px-6 mt-20 flex flex-col items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="flex flex-col items-center">
              
              <motion.span variants={fadeUp} className="font-display italic text-pub-gold text-lg sm:text-xl md:text-2xl mb-4 sm:mb-6">
                L'institution de Saulx-les-Chartreux
              </motion.span>
              
              <motion.h1 variants={fadeUp} className="font-display text-[4rem] min-[375px]:text-[4.5rem] sm:text-7xl md:text-8xl lg:text-[10rem] xl:text-[11rem] leading-[0.9] mb-8 text-white drop-shadow-2xl px-2 sm:px-4 tracking-tight pt-2">
                Chartreux
              </motion.h1>
              
              <motion.div variants={fadeUp} className="flex items-center gap-2 sm:gap-4 mb-8 sm:mb-10 w-full justify-center opacity-90">
                <div className="w-6 sm:w-8 md:w-16 h-px bg-pub-gold/50" />
                <div className="flex items-center gap-2 md:gap-3 text-[9px] sm:text-[10px] md:text-sm text-pub-gold tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase font-medium">
                  <Diamond className="w-1.5 h-1.5 sm:w-2 sm:h-2" />
                  <span>Brasserie & Tabac</span>
                  <Diamond className="w-1.5 h-1.5 sm:w-2 sm:h-2" />
                </div>
                <div className="w-6 sm:w-8 md:w-16 h-px bg-pub-gold/50" />
              </motion.div>

              <motion.p variants={fadeUp} className="text-pub-text/90 max-w-[48ch] text-sm sm:text-base md:text-lg font-light leading-relaxed mb-10 sm:mb-12 px-4 shadow-black/50 drop-shadow-sm">
                Un lieu de vie unique où se croisent habitués, passants et épicuriens. Du grand crème matinal au dîner de brasserie en terrasse.
              </motion.p>
              
              <motion.div variants={fadeUp}>
                <a href="#brasserie" aria-label="Découvrir la suite" className="flex flex-col items-center gap-3 sm:gap-4 group cursor-pointer text-pub-text/70 hover:text-pub-gold transition-colors duration-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold px-4 py-2">
                    <span className="text-[10px] sm:text-xs uppercase tracking-[0.2em] font-medium">Découvrir</span>
                    <div className="w-px h-8 sm:h-12 bg-pub-gold/30 group-hover:bg-pub-gold transition-colors duration-500 relative overflow-hidden">
                      <div className="absolute top-0 left-0 w-full h-1/2 bg-pub-gold animate-[shimmer_2s_infinite]" />
                    </div>
                </a>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* === SECTION 1: L'ADRESSE === */}
        <section id="brasserie" className="relative py-20 lg:py-40 px-6 lg:px-12 overflow-hidden">
          <div className="bg-text-watermark top-10 -left-4 lg:-left-20 hidden md:block">L'Adresse</div>
          
          <div className="max-w-[1400px] mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
            
            <motion.div 
              initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
              className="lg:col-span-5 flex flex-col items-start"
            >
              <motion.h2 variants={fadeUp} className="font-display text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[1.1] mb-6 sm:mb-8 font-normal">
                Le meilleur <br className="hidden sm:block"/>
                <span className="italic text-pub-gold">comptoir</span> de <br className="hidden sm:block"/>
                la ville.
              </motion.h2>
              
              <motion.p variants={fadeUp} className="text-pub-muted text-sm sm:text-base md:text-lg leading-relaxed mb-6 max-w-[45ch]">
                Peut-être le bar le plus animé de Saulx-les-Chartreux. Ou celui avec la plus belle terrasse ensoleillée. 
                Une chose est sûre : Le Chartreux rassemble.
              </motion.p>
              <motion.p variants={fadeUp} className="text-pub-muted text-sm sm:text-base md:text-lg leading-relaxed mb-8 sm:mb-10 max-w-[45ch]">
                Nos clients fidèles (artisans, cadres, familles) s'y retrouvent pour partager la table de notre brasserie, boire une bière pression bien tirée, ou simplement lire le journal du jour.
              </motion.p>
              
              <motion.div variants={fadeUp}>
                <a 
                  href="https://maps.google.com/?q=60+Rue+de+la+Division+Leclerc+91160+Saulx-les-Chartreux" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-3 sm:gap-4 text-[10px] sm:text-xs tracking-[0.2em] uppercase text-pub-text hover:text-pub-gold transition-colors group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold py-2 font-medium"
                >
                  <Diamond />
                  <span>Nous rendre visite</span>
                  <div className="w-8 h-px bg-pub-gold/50 group-hover:w-16 transition-all duration-300" aria-hidden="true"/>
                </a>
              </motion.div>
            </motion.div>

            <div className="lg:col-span-7 flex justify-center lg:justify-end w-full relative mt-8 lg:mt-0">
              <motion.div 
                initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-50px" }} transition={{ duration: 1, ease: "easeOut" }}
                className="relative w-full max-w-lg lg:max-w-2xl aspect-[4/5] lg:aspect-[3/4]"
              >
                <div className="absolute -inset-4 border border-pub-gold/10 z-0 hidden md:block" aria-hidden="true" />
                <img 
                  src="https://images.unsplash.com/photo-1544148103-0773bf10d330?q=80&w=1200&auto=format&fit=crop" 
                  alt="Tireuses à bière et comptoir du pub" 
                  className="w-full h-full object-cover relative z-10 grayscale-[30%] hover:grayscale-0 transition-all duration-700"
                  width="1200"
                  height="1600"
                  loading="lazy"
                  decoding="async"
                />
                
                {/* Review Badge */}
                <div className="absolute -bottom-8 left-4 right-4 sm:left-auto sm:right-auto sm:-bottom-8 sm:-left-12 lg:-left-16 bg-pub-surface p-6 sm:p-8 z-20 border border-pub-gold/20 sm:max-w-xs shadow-2xl">
                   <Diamond />
                   <blockquote className="font-display italic text-base sm:text-lg md:text-xl text-pub-text mt-3 sm:mt-4 mb-2">
                     "L'endroit est top, que ce soit pour le café ou le repas du midi : je valide !"
                   </blockquote>
                   <cite className="text-pub-gold text-[10px] md:text-xs uppercase tracking-widest not-italic">— Client Google</cite>
                </div>
              </motion.div>
            </div>

          </div>
        </section>

        {/* === SECTION 2: SERVICES GRID === */}
        <section id="services" className="relative py-20 lg:py-32 bg-pub-surface overflow-hidden border-y border-pub-gold/10">
          <div className="max-w-[1400px] mx-auto px-6 lg:px-12 relative z-10">
            
            <header className="text-center mb-12 sm:mb-16 md:mb-24">
              <span className="text-pub-gold text-[10px] sm:text-xs tracking-[0.2em] sm:tracking-[0.3em] uppercase mb-4 flex items-center justify-center gap-2 sm:gap-3">
                <Diamond className="w-1.5 h-1.5 sm:w-2 sm:h-2" /> Nos Services <Diamond className="w-1.5 h-1.5 sm:w-2 sm:h-2" />
              </span>
              <h2 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl">L'essentiel à <span className="italic text-pub-muted">portée</span></h2>
            </header>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-12 sm:gap-8 md:gap-12 lg:gap-x-12 lg:gap-y-24">
              {SERVICES_DATA.map((service, index) => (
                <motion.article 
                  key={service.id}
                  initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-50px" }} variants={fadeUp} 
                  className={`group cursor-pointer ${index === 1 ? 'md:mt-12 lg:mt-24' : ''}`} // Stagger the middle column slightly
                >
                  <figure className="aspect-[3/4] overflow-hidden relative mb-6 md:mb-8">
                    <div className="absolute inset-0 bg-pub-bg/40 group-hover:bg-transparent transition-colors duration-500 z-10" aria-hidden="true" />
                    <img 
                      src={service.img} 
                      alt={service.alt} 
                      className="w-full h-full object-cover scale-105 group-hover:scale-100 transition-transform duration-700 ease-out grayscale-[40%] group-hover:grayscale-0"
                      width="800"
                      height="1066"
                      loading="lazy"
                      decoding="async"
                    />
                  </figure>
                  <div className="flex flex-col items-center text-center px-4">
                    <span className="text-pub-gold text-xs tracking-widest uppercase mb-2 aria-hidden">{service.id}</span>
                    <h3 className="font-display text-2xl md:text-3xl mb-3 md:mb-4">{service.title}</h3>
                    <p className="text-pub-muted text-sm md:text-base leading-relaxed max-w-xs">{service.desc}</p>
                  </div>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        {/* === SECTION 3: INFOS / HORAIRES === */}
        <section id="contact" className="relative py-24 lg:py-48 px-6 lg:px-12 bg-pub-bg">
          <div className="bg-text-watermark top-20 right-10 opacity-30 text-right">Infos</div>
          
          <div className="max-w-[1400px] mx-auto relative z-10 flex flex-col lg:flex-row gap-16 lg:gap-24">
            
            <div className="lg:w-1/2 flex flex-col gap-12">
              <div>
                <h2 className="font-display text-4xl md:text-5xl mb-6">Contact & <span className="italic text-pub-gold">Réservation</span></h2>
                <p className="text-pub-muted text-base md:text-lg mb-8 leading-relaxed max-w-md">
                  Une grande tablée à réserver ? Une question sur notre menu du jour ? Appelez-nous directement ou laissez-nous un message.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="tel:0169345987" 
                    aria-label="Appeler au 01 69 34 59 87"
                    className="inline-flex items-center gap-3 bg-pub-gold text-pub-bg px-6 py-4 text-xs uppercase tracking-[0.2em] font-medium hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold"
                  >
                    <Phone size={16} /> 01 69 34 59 87
                  </a>
                </div>
              </div>

              {/* Formulaire de réservation */}
              <form onSubmit={handleReservationSubmit} className="flex flex-col gap-6 max-w-xl bg-pub-surface p-8 border border-pub-gold/10 relative overflow-hidden">
                <AnimatePresence>
                  {formStatus === 'success' && (
                    <motion.div 
                      className="absolute inset-0 bg-pub-surface z-20 flex flex-col items-center justify-center p-8 text-center"
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                    >
                      <div className="w-16 h-16 rounded-full border border-pub-gold flex items-center justify-center mb-6 text-pub-gold">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      </div>
                      <h3 className="font-display text-2xl text-pub-text mb-4">Demande Envoyée</h3>
                      <p className="text-pub-muted mb-8 text-sm max-w-sm">
                        Nous avons bien reçu votre demande de réservation. Nous vous recontacterons très vite pour confirmation.
                      </p>
                      <button 
                        type="button" 
                        onClick={() => setFormStatus('idle')} 
                        className="border border-pub-gold/30 text-pub-gold hover:bg-pub-gold hover:text-pub-bg px-6 py-4 text-xs uppercase tracking-[0.2em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold"
                      >
                        Nouvelle demande
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="flex items-center gap-3 mb-2">
                  <Diamond />
                  <h3 className="font-display text-2xl text-pub-text">Demande de réservation</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="text-xs uppercase tracking-widest text-pub-muted">Nom complet *</label>
                    <input type="text" id="name" name="name" required className="bg-pub-bg border border-pub-gold/20 text-pub-text px-4 py-3 focus:outline-none focus:border-pub-gold transition-colors" placeholder="Jean Dupont" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="phone" className="text-xs uppercase tracking-widest text-pub-muted">Téléphone *</label>
                    <input type="tel" id="phone" name="phone" required className="bg-pub-bg border border-pub-gold/20 text-pub-text px-4 py-3 focus:outline-none focus:border-pub-gold transition-colors" placeholder="06 12 34 56 78" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                   <div className="flex flex-col gap-2">
                    <label htmlFor="date" className="text-xs uppercase tracking-widest text-pub-muted">Date souhaitée *</label>
                    <input type="date" id="date" name="date" required className="bg-pub-bg border border-pub-gold/20 text-pub-text px-4 py-3 focus:outline-none focus:border-pub-gold transition-colors custom-calendar-icon" />
                  </div>
                  <div className="flex flex-col gap-2">
                    <label htmlFor="guests" className="text-xs uppercase tracking-widest text-pub-muted">Nombre de personnes *</label>
                    <select id="guests" name="guests" required className="bg-pub-bg border border-pub-gold/20 text-pub-text px-4 py-3 focus:outline-none focus:border-pub-gold transition-colors appearance-none">
                      <option value="1-2">1 à 2 personnes</option>
                      <option value="3-4">3 à 4 personnes</option>
                      <option value="5-8">5 à 8 personnes</option>
                      <option value="9+">Plus de 8 personnes</option>
                    </select>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="text-xs uppercase tracking-widest text-pub-muted">Message éventuel</label>
                  <textarea id="message" name="message" rows={3} className="bg-pub-bg border border-pub-gold/20 text-pub-text px-4 py-3 focus:outline-none focus:border-pub-gold transition-colors resize-none" placeholder="Précisez ici vos allergies, demandes spécifiques..."></textarea>
                </div>

                <button 
                  type="submit" 
                  disabled={formStatus === 'submitting'}
                  className="w-full mt-2 border border-pub-gold/30 text-pub-gold hover:bg-pub-gold hover:text-pub-bg font-medium uppercase tracking-[0.2em] text-xs py-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold disabled:opacity-50 disabled:cursor-not-allowed flex justify-center items-center gap-2"
                >
                  {formStatus === 'submitting' ? (
                    <>
                      <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                      Traitement...
                    </>
                  ) : (
                    "Envoyer la demande"
                  )}
                </button>
              </form>
            </div>

            <div className="lg:w-1/2 flex flex-col justify-center">
              <div className="flex flex-col gap-8 max-w-lg lg:ml-auto">
                <h3 className="text-xs uppercase tracking-[0.3em] text-pub-gold mb-2 md:mb-4 flex items-center gap-3">
                  <Diamond /> Horaires d'ouverture
                </h3>
                
                <article className="border-t border-pub-gold/10 pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-12 group">
                    <h4 className="font-display italic text-2xl w-32 shrink-0 group-hover:text-pub-gold transition-colors">Lun, Mar, Jeu</h4>
                    <div>
                      <p className="text-pub-text text-base md:text-lg uppercase tracking-wider mb-2">Service Continu</p>
                      <p className="text-pub-muted text-sm leading-relaxed">Horaires réguliers de semaine. Le bar et les services Tabac/Presse sont continus.</p>
                    </div>
                  </div>
                </article>

                <article className="border-t border-pub-gold/10 pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-12 group">
                    <h4 className="font-display italic text-2xl w-32 shrink-0 text-pub-gold">Mercredi</h4>
                    <div>
                      <p className="text-pub-text text-base md:text-lg uppercase tracking-wider mb-2">L'Aurore</p>
                      <p className="text-pub-muted text-sm leading-relaxed">Le comptoir s'anime dès 7h00. Parfait pour le premier café avant de démarrer la journée de travail.</p>
                    </div>
                  </div>
                </article>

                <article className="border-t border-pub-gold/10 pt-6">
                  <div className="flex flex-col sm:flex-row sm:items-baseline gap-2 sm:gap-12 group">
                    <h4 className="font-display italic text-2xl w-32 shrink-0 group-hover:text-pub-gold transition-colors">Ven, Week-end</h4>
                    <div>
                      <p className="text-pub-text text-base md:text-lg uppercase tracking-wider mb-2">Ambiance Brasserie</p>
                      <p className="text-pub-muted text-sm leading-relaxed">Retransmissions au PMU, déjeuners animés. Contactez-nous pour réserver une belle place en terrasse.</p>
                    </div>
                  </div>
                </article>
              </div>
            </div>

          </div>
        </section>
      </main>

      {/* === FOOTER === */}
      <footer className="bg-pub-surface border-t border-pub-gold/10 py-16 lg:py-24 px-6 lg:px-12 text-center">
        <div className="max-w-[1400px] mx-auto flex flex-col items-center">
          <Diamond className="w-6 h-6 mb-4" />
          <p className="font-display text-3xl md:text-4xl text-pub-text mt-4 mb-4 tracking-wider">Le Chartreux</p>
          <address className="text-pub-muted max-w-sm mb-12 uppercase text-[10px] md:text-xs tracking-widest leading-loose not-italic">
            60 Rue de la Division Leclerc<br/>
            91160 Saulx-les-Chartreux
          </address>
          
          <div className="flex gap-6 mb-16">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Nous suivre sur Facebook"
              className="w-12 h-12 border border-pub-gold/20 flex items-center justify-center text-pub-gold hover:bg-pub-gold hover:text-pub-bg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold"
            >
              <Facebook size={18} />
            </a>
            <a 
              href="https://maps.google.com/?q=60+Rue+de+la+Division+Leclerc+91160+Saulx-les-Chartreux" 
              target="_blank" 
              rel="noopener noreferrer" 
              aria-label="Voir l'itinéraire sur Google Maps"
              className="w-12 h-12 border border-pub-gold/20 flex items-center justify-center text-pub-gold hover:bg-pub-gold hover:text-pub-bg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pub-gold"
            >
              <MapPin size={18} />
            </a>
          </div>

          <div className="w-full flex flex-col md:flex-row justify-between items-center pt-8 border-t border-pub-gold/10 text-[10px] md:text-xs tracking-widest text-pub-muted uppercase gap-4">
            <span>© {new Date().getFullYear()} Le Chartreux. Tous droits réservés.</span>
            <span>Design Éditorial et Dévelopement Premium</span>
          </div>
        </div>
      </footer>
    </>
  );
}
