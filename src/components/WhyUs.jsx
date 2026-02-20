import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { TrendingUp, BadgeCheck, Lock, HeadphonesIcon } from 'lucide-react';

const benefits = [
  {
    icon: TrendingUp,
    title: 'Market Expertise',
    desc: 'Deep knowledge of local and national real estate trends to help you make informed investment decisions.',
    iconColor: '#B19079',
    bg: 'rgba(177,144,121,0.15)',
    border: 'rgba(177,144,121,0.2)',
    number: '01',
  },
  {
    icon: BadgeCheck,
    title: 'Verified Listings',
    desc: 'Every property in our portfolio is thoroughly vetted, inspected, and certified before being listed.',
    iconColor: '#C9A990',
    bg: 'rgba(201,169,144,0.15)',
    border: 'rgba(201,169,144,0.2)',
    number: '02',
  },
  {
    icon: Lock,
    title: 'Secure Transactions',
    desc: 'Bank-grade security protocols and complete legal compliance protect every transaction you make.',
    iconColor: '#EFEBE0',
    bg: 'rgba(239,235,224,0.08)',
    border: 'rgba(239,235,224,0.15)',
    number: '03',
  },
  {
    icon: HeadphonesIcon,
    title: 'End-to-End Support',
    desc: 'From your very first inquiry to closing day and beyond, our team is with you every step of the way.',
    iconColor: '#d8cfc0',
    bg: 'rgba(216,207,192,0.1)',
    border: 'rgba(216,207,192,0.18)',
    number: '04',
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.13 } },
};

const itemVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function WhyUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="why-us"
      className="py-24 px-4 sm:px-6 relative overflow-hidden"
      aria-labelledby="why-us-title"
    >
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-40 -right-40 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: 'rgba(177,144,121,0.04)' }} />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full blur-3xl"
          style={{ background: 'rgba(239,235,224,0.03)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block text-sm font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#B19079' }}>
              Our Advantages
            </span>
            <h2
              id="why-us-title"
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight"
              style={{ color: '#EFEBE0' }}
            >
              Why Choose
              <span className="block text-gold-gradient">UrbanNest?</span>
            </h2>
            <p className="text-lg leading-relaxed mb-10" style={{ color: '#a89a88' }}>
              We're not just agents — we're your lifelong real estate partners. Here's why thousands
              of clients trust us with their most important financial decisions.
            </p>

            {/* Visual stat element */}
            <div className="glass-card rounded-2xl p-8 inline-block relative overflow-hidden">
              <div className="shimmer absolute inset-0" />
              <div className="relative z-10">
                <div className="font-display text-6xl font-bold text-gold-gradient mb-1">98%</div>
                <div className="font-medium" style={{ color: '#d8cfc0' }}>Client Retention Rate</div>
                <div className="text-sm mt-1" style={{ color: '#7a5b47' }}>Clients who come back for more</div>
                <div className="flex items-center gap-1 mt-3">
                  {[1,2,3,4,5].map(i => (
                    <svg key={i} className="w-4 h-4" style={{ color: '#B19079' }} fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                  <span className="text-xs ml-1" style={{ color: '#7a5b47' }}>Rated 5/5 by clients</span>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Benefit Cards */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid sm:grid-cols-2 gap-5"
          >
            {benefits.map((benefit) => (
              <motion.div
                key={benefit.title}
                variants={itemVariants}
                className="glass-card rounded-2xl p-6 group hover:scale-[1.03] transition-all duration-300 relative overflow-hidden"
                style={{ borderColor: benefit.border }}
                role="article"
                aria-label={benefit.title}
              >
                <span
                  className="absolute -bottom-4 -right-2 font-display text-7xl font-bold select-none pointer-events-none"
                  style={{ color: 'rgba(239,235,224,0.03)' }}
                >
                  {benefit.number}
                </span>

                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300"
                  style={{ background: benefit.bg }}
                >
                  <benefit.icon size={22} style={{ color: benefit.iconColor }} aria-hidden="true" />
                </div>

                <h3 className="font-semibold text-lg mb-2" style={{ color: '#EFEBE0' }}>
                  {benefit.title}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: '#a89a88' }}>
                  {benefit.desc}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
