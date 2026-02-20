import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Alexandra Johnson',
    role: 'First-Time Homebuyer',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&auto=format',
    review: "UrbanNest Realty transformed my dream of homeownership into reality. Their agents were incredibly knowledgeable and patient throughout the entire process. I couldn't be happier with my new penthouse!",
    rating: 5,
    property: 'SkyLine Penthouse, Manhattan',
  },
  {
    id: 2,
    name: 'Marcus Thompson',
    role: 'Real Estate Investor',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&auto=format',
    review: "As a seasoned investor, I've worked with many agencies. UrbanNest stands out for their transparency and deep market insight. They helped me build a portfolio worth over $8M. Exceptional service!",
    rating: 5,
    property: 'Multiple commercial properties',
  },
  {
    id: 3,
    name: 'Sophia Martinez',
    role: 'Luxury Home Buyer',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&auto=format',
    review: 'The team at UrbanNest made our villa purchase seamless. From the first viewing to closing, every step was handled with professionalism and care. Our Beverly Hills villa is absolutely stunning!',
    rating: 5,
    property: 'Sunset Ridge Estate, Beverly Hills',
  },
  {
    id: 4,
    name: 'David Chen',
    role: 'Property Developer',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&auto=format',
    review: "UrbanNest's market expertise and verified listings saved us significant time and money. Their end-to-end support throughout our commercial development project was invaluable. Highly recommended!",
    rating: 5,
    property: 'The Business Tower, Chicago',
  },
];

function StarRating({ rating }) {
  return (
    <div className="flex gap-1" aria-label={`Rating: ${rating} out of 5 stars`}>
      {[1,2,3,4,5].map((star) => (
        <svg key={star} className="w-5 h-5" style={{ color: star <= rating ? '#B19079' : '#3d2d22' }}
          fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function TestimonialCard({ t }) {
  return (
    <div className="glass-card rounded-2xl p-7 group hover:scale-[1.02] transition-all duration-300"
      style={{ borderColor: 'rgba(239,235,224,0.07)' }}
      role="article" aria-label={`Testimonial from ${t.name}`}>
      <Quote size={28} style={{ color: 'rgba(177,144,121,0.45)' }} className="mb-5" aria-hidden="true" />
      <p className="leading-relaxed mb-6 italic" style={{ color: '#d8cfc0' }}>"{t.review}"</p>
      <div className="h-px mb-5" style={{ background: 'linear-gradient(90deg, rgba(177,144,121,0.3), transparent)' }} />
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <img src={t.avatar} alt={t.name}
            className="w-12 h-12 rounded-full object-cover"
            style={{ border: '2px solid rgba(177,144,121,0.4)' }} />
          <div>
            <div className="font-semibold text-sm" style={{ color: '#EFEBE0' }}>{t.name}</div>
            <div className="text-xs" style={{ color: '#7a5b47' }}>{t.role}</div>
          </div>
        </div>
        <StarRating rating={t.rating} />
      </div>
      <div className="mt-3 text-xs font-medium" style={{ color: 'rgba(177,144,121,0.65)' }}>
        📍 {t.property}
      </div>
    </div>
  );
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const prev = () => setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () => setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section id="testimonials"
      className="py-24 px-4 sm:px-6 relative overflow-hidden"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(34,25,18,0.2), transparent)' }}
      aria-labelledby="testimonials-title">
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />
      <div className="absolute top-1/2 right-0 w-80 h-80 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"
        style={{ background: 'rgba(177,144,121,0.04)' }} />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#B19079' }}>
            Client Stories
          </span>
          <h2 id="testimonials-title"
            className="font-display text-4xl sm:text-5xl font-bold mb-4 section-title-underline"
            style={{ color: '#EFEBE0' }}>
            What Our Clients Say
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#a89a88' }}>
            Thousands of satisfied clients have found their perfect property with UrbanNest Realty.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
        >
          {/* Desktop Grid */}
          <div className="hidden lg:grid grid-cols-2 gap-6 mb-8">
            {testimonials.map((t, i) => (
              <motion.div key={t.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.12 }}>
                <TestimonialCard t={t} />
              </motion.div>
            ))}
          </div>

          {/* Mobile Carousel */}
          <div className="lg:hidden">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.35 }}
              >
                <TestimonialCard t={testimonials[current]} />
              </motion.div>
            </AnimatePresence>
            <div className="flex items-center justify-center gap-4 mt-6">
              <button onClick={prev}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center transition-all"
                style={{ color: '#B19079' }} aria-label="Previous testimonial">
                <ChevronLeft size={20} />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button key={i} onClick={() => setCurrent(i)}
                    className="h-2 rounded-full transition-all duration-300"
                    style={{ width: i === current ? '2rem' : '0.5rem', background: i === current ? '#B19079' : '#3d2d22' }}
                    aria-label={`Go to testimonial ${i + 1}`} />
                ))}
              </div>
              <button onClick={next}
                className="w-10 h-10 rounded-full glass-card flex items-center justify-center transition-all"
                style={{ color: '#B19079' }} aria-label="Next testimonial">
                <ChevronRight size={20} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-8 mt-14 text-sm"
          style={{ color: '#7a5b47' }}
        >
          {[
            { icon: '✓', text: 'Licensed & Certified' },
            { icon: '🔒', text: 'Secure & Trusted' },
            { icon: '⭐', text: '10,000+ Happy Clients' },
            { icon: '🕐', text: '15+ Years in Business' },
          ].map((badge, i) => (
            <div key={badge.text} className="flex items-center gap-2">
              <span style={{ color: '#B19079' }}>{badge.icon}</span>
              <span>{badge.text}</span>
              {i < 3 && <span className="w-1 h-1 rounded-full hidden sm:block ml-6" style={{ background: '#3d2d22' }} />}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
