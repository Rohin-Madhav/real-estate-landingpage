import { motion } from 'framer-motion';
import { Home, Facebook, Twitter, Instagram, Linkedin, Youtube, ArrowUp } from 'lucide-react';

const quickLinks = [
  { label: 'Browse Properties', href: '#properties' },
  { label: 'About Us', href: '#about' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Client Testimonials', href: '#testimonials' },
  { label: 'Contact Us', href: '#contact' },
];

const propertyTypes = [
  { label: 'Luxury Villas', href: '#properties' },
  { label: 'Penthouses', href: '#properties' },
  { label: 'Apartments', href: '#properties' },
  { label: 'Commercial Spaces', href: '#properties' },
  { label: 'Townhouses', href: '#properties' },
];

const socials = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Youtube, label: 'YouTube', href: '#' },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });
  const handleNavClick = (href) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="relative pt-20 pb-8 px-4 sm:px-6 overflow-hidden" role="contentinfo">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.4), transparent)' }} />
      <div className="absolute inset-0"
        style={{ background: 'linear-gradient(to bottom, #1C1108, #160f09, #0e0904)' }} />
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full blur-3xl pointer-events-none"
        style={{ background: 'rgba(177,144,121,0.03)' }} />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Main Footer Content */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-14">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <a href="#home" onClick={(e) => { e.preventDefault(); scrollToTop(); }}
              className="flex items-center gap-2 mb-5 group" aria-label="UrbanNest Realty home">
              <div className="w-10 h-10 rounded-lg btn-gold flex items-center justify-center relative overflow-hidden">
                <span className="relative z-10">
                  <Home size={20} style={{ color: '#1C1108' }} aria-hidden="true" />
                </span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-display font-bold text-xl transition-colors" style={{ color: '#EFEBE0' }}>
                  UrbanNest
                </span>
                <span className="text-xs font-semibold tracking-[0.2em] uppercase" style={{ color: '#B19079' }}>
                  Realty
                </span>
              </div>
            </a>
            <p className="text-sm leading-relaxed mb-6" style={{ color: '#5e4434' }}>
              Find Your Dream Home with Confidence. Premium real estate services for buyers, sellers, and investors since 2009.
            </p>

            {/* Social Icons */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <motion.a key={social.label} href={social.href}
                  whileHover={{ scale: 1.15, y: -2 }} whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 rounded-lg glass-card flex items-center justify-center transition-colors duration-300"
                  style={{ color: '#5e4434' }}
                  aria-label={`Follow us on ${social.label}`}>
                  <social.icon size={16} aria-hidden="true" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ color: '#EFEBE0' }}>
              <span className="w-6 h-0.5 rounded-full" style={{ background: '#B19079' }} />
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm flex items-center gap-2 group transition-colors duration-300"
                    style={{ color: '#5e4434' }}>
                    <span className="w-0 group-hover:w-3 h-0.5 rounded-full transition-all duration-300"
                      style={{ background: '#B19079' }} />
                    <span className="group-hover:text-taupe-400 transition-colors">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ color: '#EFEBE0' }}>
              <span className="w-6 h-0.5 rounded-full" style={{ background: '#B19079' }} />
              Properties
            </h3>
            <ul className="space-y-3">
              {propertyTypes.map((link) => (
                <li key={link.label}>
                  <a href={link.href} onClick={(e) => { e.preventDefault(); handleNavClick(link.href); }}
                    className="text-sm flex items-center gap-2 group transition-colors duration-300"
                    style={{ color: '#5e4434' }}>
                    <span className="w-0 group-hover:w-3 h-0.5 rounded-full transition-all duration-300"
                      style={{ background: '#B19079' }} />
                    <span className="group-hover:text-taupe-400 transition-colors">{link.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-bold text-base mb-5 flex items-center gap-2" style={{ color: '#EFEBE0' }}>
              <span className="w-6 h-0.5 rounded-full" style={{ background: '#B19079' }} />
              Newsletter
            </h3>
            <p className="text-sm mb-4 leading-relaxed" style={{ color: '#5e4434' }}>
              Get the latest property listings and market updates delivered to your inbox.
            </p>
            <div className="flex flex-col gap-2">
              <input type="email" placeholder="Your email address"
                className="rounded-xl px-4 py-3 text-sm focus:outline-none transition-colors"
                style={{ background: 'rgba(239,235,224,0.05)', border: '1px solid rgba(239,235,224,0.1)', color: '#EFEBE0' }}
                aria-label="Newsletter email subscription" />
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                className="btn-gold py-3 rounded-xl text-sm font-bold relative overflow-hidden"
                aria-label="Subscribe to newsletter">
                <span className="relative z-10">Subscribe Now</span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="gold-divider mb-8 opacity-20" />

        {/* Bottom Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-center sm:text-left" style={{ color: '#3d2d22' }}>
            © {new Date().getFullYear()} UrbanNest Realty. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-sm" style={{ color: '#3d2d22' }}>
            <a href="#" className="transition-colors" style={{ ':hover': { color: '#B19079' } }}
              onMouseEnter={e => e.target.style.color='#B19079'}
              onMouseLeave={e => e.target.style.color='#3d2d22'}>Privacy Policy</a>
            <span style={{ color: '#2a1d14' }}>·</span>
            <a href="#" className="transition-colors"
              onMouseEnter={e => e.target.style.color='#B19079'}
              onMouseLeave={e => e.target.style.color='#3d2d22'}>Terms of Service</a>
            <span style={{ color: '#2a1d14' }}>·</span>
            <a href="#" className="transition-colors"
              onMouseEnter={e => e.target.style.color='#B19079'}
              onMouseLeave={e => e.target.style.color='#3d2d22'}>Sitemap</a>
          </div>
        </div>
      </div>

      {/* Scroll to top button */}
      <motion.button onClick={scrollToTop}
        whileHover={{ scale: 1.1, y: -2 }} whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 z-50 w-12 h-12 btn-gold rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
        aria-label="Scroll to top">
        <span className="relative z-10">
          <ArrowUp size={20} style={{ color: '#1C1108' }} aria-hidden="true" />
        </span>
      </motion.button>
    </footer>
  );
}
