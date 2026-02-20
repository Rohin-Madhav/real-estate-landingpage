import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, MapPin, Handshake } from 'lucide-react';

const stats = [
  { value: '15+', label: 'Years of Experience' },
  { value: '2,500+', label: 'Properties Sold' },
  { value: '10,000+', label: 'Happy Clients' },
  { value: '98%', label: 'Client Satisfaction' },
];

const features = [
  {
    icon: Shield,
    title: 'Trusted Agents',
    desc: 'Our certified agents bring years of market expertise and a commitment to finding you the perfect property.',
    iconColor: '#B19079',
    bg: 'rgba(177,144,121,0.12)',
    border: 'rgba(177,144,121,0.25)',
  },
  {
    icon: MapPin,
    title: 'Prime Locations',
    desc: 'Access an exclusive portfolio of premium properties in the most sought-after neighborhoods and districts.',
    iconColor: '#C9A990',
    bg: 'rgba(201,169,144,0.12)',
    border: 'rgba(201,169,144,0.25)',
  },
  {
    icon: Handshake,
    title: 'Transparent Deals',
    desc: 'Every transaction is handled with complete transparency, honesty, and integrity from start to finish.',
    iconColor: '#EFEBE0',
    bg: 'rgba(239,235,224,0.08)',
    border: 'rgba(239,235,224,0.2)',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="about" className="py-24 px-4 sm:px-6 relative overflow-hidden" aria-labelledby="about-title">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full blur-3xl"
          style={{ background: 'rgba(34,25,18,0.4)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-sm font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#B19079' }}>
            Who We Are
          </span>
          <h2
            id="about-title"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 section-title-underline"
            style={{ color: '#EFEBE0' }}
          >
            About UrbanNest Realty
          </h2>
          <p className="text-lg max-w-3xl mx-auto leading-relaxed" style={{ color: '#a89a88' }}>
            For over 15 years, UrbanNest Realty has been the trusted partner for homebuyers, sellers, and investors
            seeking premium properties. We combine deep market knowledge with a personalized approach to deliver
            an unmatched real estate experience.
          </p>
        </motion.div>

        {/* Two-column layout */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <p className="text-lg leading-relaxed mb-6" style={{ color: '#d8cfc0' }}>
              At UrbanNest Realty, we believe that finding the perfect home is one of life's most significant
              milestones. That's why our dedicated team of certified professionals provides end-to-end support,
              from initial consultation to closing, ensuring a seamless and rewarding experience.
            </p>
            <p className="leading-relaxed mb-8" style={{ color: '#a89a88' }}>
              With an exclusive portfolio spanning luxury apartments, sprawling villas, and premium commercial
              spaces, we offer unparalleled access to the finest real estate across prime locations. Every
              listing is meticulously verified and presented with full transparency.
            </p>
            <div className="flex flex-wrap gap-4">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-gold px-7 py-3 rounded-xl text-sm font-bold relative overflow-hidden"
              >
                <span className="relative z-10">Meet Our Team</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => document.querySelector('#properties')?.scrollIntoView({ behavior: 'smooth' })}
                className="btn-outline px-7 py-3 rounded-xl text-sm font-bold"
              >
                View Portfolio
              </motion.button>
            </div>
          </motion.div>

          {/* Stats grid */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 gap-4"
          >
            {stats.map((stat) => (
              <motion.div
                key={stat.label}
                variants={itemVariants}
                className="glass-card rounded-2xl p-6 text-center group hover:border-taupe-500/30 transition-all duration-300"
              >
                <div className="stat-number mb-2 group-hover:scale-105 transition-transform duration-300">
                  {stat.value}
                </div>
                <p className="text-sm font-medium" style={{ color: '#a89a88' }}>{stat.label}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Gold divider */}
        <div className="gold-divider mb-20 opacity-30" />

        {/* Feature Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {features.map((feat) => (
            <motion.div
              key={feat.title}
              variants={itemVariants}
              className="relative glass-card rounded-2xl p-8 group hover:scale-[1.02] transition-all duration-400 overflow-hidden"
              style={{ borderColor: feat.border }}
              role="article"
            >
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-400 rounded-2xl"
                style={{ background: `linear-gradient(135deg, ${feat.bg}, transparent)` }}
              />
              <div className="relative z-10">
                <div
                  className="feature-icon w-14 h-14 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: feat.bg }}
                >
                  <feat.icon size={26} style={{ color: feat.iconColor }} aria-hidden="true" />
                </div>
                <h3 className="font-display text-xl font-bold mb-3 transition-colors" style={{ color: '#EFEBE0' }}>
                  {feat.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#a89a88' }}>
                  {feat.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
