import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Phone } from 'lucide-react';

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section className="py-20 px-4 sm:px-6 relative overflow-hidden" aria-labelledby="cta-title">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=70&auto=format&fit=crop"
          alt="" className="w-full h-full object-cover" aria-hidden="true" loading="lazy"
        />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg, rgba(28,17,8,0.95) 0%, rgba(50,30,14,0.85) 50%, rgba(28,17,8,0.95) 100%)' }} />
        <div className="absolute inset-0"
          style={{ background: 'linear-gradient(to bottom, #1C1108 0%, transparent 20%, transparent 80%, #1C1108 100%)' }} />
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(177,144,121,0.08)' }} />
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-72 h-72 rounded-full blur-3xl"
          style={{ background: 'rgba(239,235,224,0.05)' }} />
      </div>

      <div className="max-w-4xl mx-auto text-center relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <div className="inline-flex items-center gap-2 glass-card px-4 py-2 rounded-full mb-6">
            <span className="w-2 h-2 rounded-full pulse-dot" style={{ background: '#B19079' }} />
            <span className="text-sm font-semibold" style={{ color: '#C9A990' }}>Expert Agents Standing By</span>
          </div>

          <h2 id="cta-title"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 hero-text-shadow"
            style={{ color: '#EFEBE0' }}>
            Ready to Find Your
            <span className="block text-gold-gradient">Perfect Property?</span>
          </h2>

          <p className="text-xl mb-10 max-w-2xl mx-auto leading-relaxed" style={{ color: '#d8cfc0' }}>
            Our expert agents are available 7 days a week to guide you through your real estate journey.
            Take the first step today.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <motion.a href="#contact"
              onClick={(e) => { e.preventDefault(); document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' }); }}
              whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.97 }}
              className="btn-gold inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-lg font-bold relative overflow-hidden"
              aria-label="Contact an agent">
              <span className="relative z-10 flex items-center gap-2">
                <Phone size={20} />
                Contact an Agent
              </span>
            </motion.a>
            <motion.a href="#properties"
              onClick={(e) => { e.preventDefault(); document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' }); }}
              whileHover={{ scale: 1.06, y: -2 }} whileTap={{ scale: 0.97 }}
              className="btn-outline inline-flex items-center justify-center gap-2 px-10 py-4 rounded-xl text-lg font-bold"
              aria-label="Explore properties">
              Explore Properties
            </motion.a>
          </div>

          <div className="flex items-center justify-center gap-6 mt-10 text-xs" style={{ color: '#7a5b47' }}>
            <span>✓ No commitment required</span>
            <span>✓ Free consultation</span>
            <span>✓ 24/7 support</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
