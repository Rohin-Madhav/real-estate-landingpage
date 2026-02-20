import { motion } from 'framer-motion';
import { Search, MapPin, DollarSign, Home, ChevronDown } from 'lucide-react';

const HERO_BG = 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=1920&q=85&auto=format&fit=crop';

export default function Hero() {
  const handleSearch = (e) => {
    e.preventDefault();
    const target = document.querySelector('#properties');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      aria-label="Hero section"
    >
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={HERO_BG}
          alt="Luxury modern home"
          className="w-full h-full object-cover"
          loading="eager"
        />
        {/* Warm dark overlay */}
        <div className="hero-overlay absolute inset-0" />
        {/* Bottom gradient */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-dark-950 to-transparent" />
      </div>

      {/* Decorative animated orbs */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 -left-32 w-96 h-96 rounded-full blur-3xl animate-pulse"
          style={{ background: 'rgba(177,144,121,0.08)' }} />
        <div className="absolute bottom-1/4 -right-32 w-80 h-80 rounded-full blur-3xl animate-pulse"
          style={{ background: 'rgba(239,235,224,0.06)', animationDelay: '1.5s' }} />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-6xl mx-auto pt-24 pb-8">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6"
          aria-label="Award badge"
        >
          <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#B19079' }} />
          <span className="text-sm font-semibold tracking-wide" style={{ color: '#C9A990' }}>
            #1 Luxury Real Estate in the Region
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
          className="font-display text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold hero-text-shadow mb-6 leading-none"
          style={{ color: '#EFEBE0' }}
        >
          Discover
          <span className="block text-gold-gradient">Luxury Living</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-lg sm:text-xl lg:text-2xl max-w-2xl mx-auto mb-10 leading-relaxed"
          style={{ color: '#d8cfc0' }}
        >
          Buy, sell, or invest in premium properties with trusted experts.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-14"
        >
          <motion.a
            href="#properties"
            onClick={(e) => { e.preventDefault(); document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' }); }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-gold inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold relative overflow-hidden"
            aria-label="Browse our properties"
          >
            <span className="relative z-10 flex items-center gap-2">
              <Home size={18} />
              Browse Properties
            </span>
          </motion.a>
          <motion.a
            href="#contact"
            onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline inline-flex items-center justify-center gap-2 px-8 py-4 rounded-xl text-base font-bold"
            aria-label="Schedule a consultation"
          >
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            Schedule Consultation
          </motion.a>
        </motion.div>

        {/* Search Bar */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="glass-card rounded-2xl p-3 max-w-4xl mx-auto shadow-2xl"
          role="search"
          aria-label="Property search"
        >
          <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
            {/* Location */}
            <div className="flex items-center gap-2 rounded-xl px-4 py-3 flex-1 transition-colors"
              style={{ background: 'rgba(239,235,224,0.06)', border: '1px solid rgba(239,235,224,0.12)' }}>
              <MapPin size={18} style={{ color: '#B19079' }} className="flex-shrink-0" aria-hidden="true" />
              <select
                className="bg-transparent text-sm w-full focus:outline-none cursor-pointer"
                style={{ color: '#EFEBE0' }}
                aria-label="Select location"
                defaultValue=""
              >
                <option value="" disabled style={{ background: '#221912' }}>Select Location</option>
                <option style={{ background: '#221912' }}>New York, NY</option>
                <option style={{ background: '#221912' }}>Los Angeles, CA</option>
                <option style={{ background: '#221912' }}>Miami, FL</option>
                <option style={{ background: '#221912' }}>Chicago, IL</option>
                <option style={{ background: '#221912' }}>San Francisco, CA</option>
                <option style={{ background: '#221912' }}>Austin, TX</option>
              </select>
            </div>

            {/* Price Range */}
            <div className="flex items-center gap-2 rounded-xl px-4 py-3 flex-1 transition-colors"
              style={{ background: 'rgba(239,235,224,0.06)', border: '1px solid rgba(239,235,224,0.12)' }}>
              <DollarSign size={18} style={{ color: '#B19079' }} className="flex-shrink-0" aria-hidden="true" />
              <select
                className="bg-transparent text-sm w-full focus:outline-none cursor-pointer"
                style={{ color: '#EFEBE0' }}
                aria-label="Select price range"
                defaultValue=""
              >
                <option value="" disabled style={{ background: '#221912' }}>Price Range</option>
                <option style={{ background: '#221912' }}>Under $500K</option>
                <option style={{ background: '#221912' }}>$500K – $1M</option>
                <option style={{ background: '#221912' }}>$1M – $2M</option>
                <option style={{ background: '#221912' }}>$2M – $5M</option>
                <option style={{ background: '#221912' }}>$5M+</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="flex items-center gap-2 rounded-xl px-4 py-3 flex-1 transition-colors"
              style={{ background: 'rgba(239,235,224,0.06)', border: '1px solid rgba(239,235,224,0.12)' }}>
              <Home size={18} style={{ color: '#B19079' }} className="flex-shrink-0" aria-hidden="true" />
              <select
                className="bg-transparent text-sm w-full focus:outline-none cursor-pointer"
                style={{ color: '#EFEBE0' }}
                aria-label="Select property type"
                defaultValue=""
              >
                <option value="" disabled style={{ background: '#221912' }}>Property Type</option>
                <option style={{ background: '#221912' }}>Apartment</option>
                <option style={{ background: '#221912' }}>Villa</option>
                <option style={{ background: '#221912' }}>Penthouse</option>
                <option style={{ background: '#221912' }}>Commercial</option>
                <option style={{ background: '#221912' }}>Townhouse</option>
              </select>
            </div>

            {/* Search Button */}
            <motion.button
              type="submit"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="btn-gold flex items-center justify-center gap-2 px-8 py-3 rounded-xl text-sm font-bold relative overflow-hidden whitespace-nowrap"
              aria-label="Search properties"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Search size={18} />
                Search
              </span>
            </motion.button>
          </form>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-10 text-sm"
          style={{ color: '#a89a88' }}
        >
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg" style={{ color: '#C9A990' }}>2,500+</span>
            <span>Properties Listed</span>
          </div>
          <div className="w-1 h-1 rounded-full hidden sm:block" style={{ background: 'rgba(177,144,121,0.6)' }} />
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg" style={{ color: '#C9A990' }}>98%</span>
            <span>Client Satisfaction</span>
          </div>
          <div className="w-1 h-1 rounded-full hidden sm:block" style={{ background: 'rgba(177,144,121,0.6)' }} />
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg" style={{ color: '#C9A990' }}>15+</span>
            <span>Years Experience</span>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-1"
        style={{ color: '#a89a88' }}
        aria-hidden="true"
      >
        <span className="text-xs tracking-widest uppercase">Scroll Down</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} style={{ color: '#B19079' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
