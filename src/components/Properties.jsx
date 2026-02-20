import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Bed, Bath, Maximize, MapPin, Eye, Heart } from 'lucide-react';

const properties = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?w=800&q=80&auto=format&fit=crop',
    price: '$4,250,000',
    location: 'Beverly Hills, CA',
    type: 'Villa',
    typeBadgeStyle: { background: 'rgba(177,144,121,0.2)', color: '#C9A990', border: '1px solid rgba(177,144,121,0.3)' },
    name: 'Sunset Ridge Estate',
    beds: 6, baths: 5, area: '7,200 sq ft',
    tag: 'Featured',
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800&q=80&auto=format&fit=crop',
    price: '$1,850,000',
    location: 'Manhattan, NY',
    type: 'Penthouse',
    typeBadgeStyle: { background: 'rgba(239,235,224,0.12)', color: '#EFEBE0', border: '1px solid rgba(239,235,224,0.2)' },
    name: 'SkyLine Penthouse',
    beds: 4, baths: 3, area: '3,500 sq ft',
    tag: 'New',
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80&auto=format&fit=crop',
    price: '$890,000',
    location: 'Miami Beach, FL',
    type: 'Apartment',
    typeBadgeStyle: { background: 'rgba(150,116,93,0.2)', color: '#B19079', border: '1px solid rgba(150,116,93,0.3)' },
    name: 'Ocean Breeze Suite',
    beds: 3, baths: 2, area: '2,100 sq ft',
    tag: 'Hot',
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&q=80&auto=format&fit=crop',
    price: '$2,200,000',
    location: 'Malibu, CA',
    type: 'Villa',
    typeBadgeStyle: { background: 'rgba(177,144,121,0.2)', color: '#C9A990', border: '1px solid rgba(177,144,121,0.3)' },
    name: 'Pacific View Villa',
    beds: 5, baths: 4, area: '5,800 sq ft',
    tag: 'Featured',
  },
  {
    id: 5,
    image: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=800&q=80&auto=format&fit=crop',
    price: '$3,400,000',
    location: 'Chicago, IL',
    type: 'Commercial',
    typeBadgeStyle: { background: 'rgba(239,235,224,0.08)', color: '#d8cfc0', border: '1px solid rgba(239,235,224,0.15)' },
    name: 'The Business Tower',
    beds: null, baths: null, area: '12,000 sq ft',
    tag: 'Investment',
  },
  {
    id: 6,
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&q=80&auto=format&fit=crop',
    price: '$1,200,000',
    location: 'Austin, TX',
    type: 'Apartment',
    typeBadgeStyle: { background: 'rgba(150,116,93,0.2)', color: '#B19079', border: '1px solid rgba(150,116,93,0.3)' },
    name: 'Highland Loft',
    beds: 3, baths: 2, area: '2,800 sq ft',
    tag: 'New',
  },
];

const tagStyles = {
  Featured:    { background: 'rgba(177,144,121,0.9)',  color: '#1C1108' },
  New:         { background: 'rgba(239,235,224,0.85)', color: '#1C1108' },
  Hot:         { background: 'rgba(150,116,93,0.9)',   color: '#EFEBE0' },
  Investment:  { background: 'rgba(34,25,18,0.9)',     color: '#C9A990', border: '1px solid rgba(177,144,121,0.5)' },
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

export default function Properties() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section
      id="properties"
      className="py-24 px-4 sm:px-6 relative"
      style={{ background: 'linear-gradient(to bottom, transparent, rgba(34,25,18,0.25), transparent)' }}
      aria-labelledby="properties-title"
    >
      <div className="absolute top-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />
      <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />

      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-14"
        >
          <span className="inline-block text-sm font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#B19079' }}>
            Our Listings
          </span>
          <h2
            id="properties-title"
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 section-title-underline"
            style={{ color: '#EFEBE0' }}
          >
            Featured Properties
          </h2>
          <p className="text-lg max-w-2xl mx-auto" style={{ color: '#a89a88' }}>
            Handpicked luxury properties across the most desirable locations.
            Each listing is verified and curated by our expert team.
          </p>
        </motion.div>

        {/* Property Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? 'visible' : 'hidden'}
          className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {properties.map((prop) => (
            <motion.article
              key={prop.id}
              variants={cardVariants}
              className="property-card glass-card rounded-2xl overflow-hidden group cursor-pointer"
              aria-label={`${prop.name} - ${prop.price}`}
            >
              <div className="relative h-60 overflow-hidden">
                <img
                  src={prop.image}
                  alt={prop.name}
                  className="property-img w-full h-full object-cover"
                  loading="lazy"
                />
                <div className="absolute inset-0" style={{ background: 'linear-gradient(to top, rgba(28,17,8,0.85) 0%, transparent 60%)' }} />

                {/* Tag badge */}
                <span
                  className="absolute top-4 left-4 text-xs font-bold px-3 py-1 rounded-full"
                  style={tagStyles[prop.tag]}
                >
                  {prop.tag}
                </span>

                {/* Type badge */}
                <span
                  className="absolute top-4 right-4 text-xs font-semibold px-3 py-1 rounded-full backdrop-blur-sm"
                  style={prop.typeBadgeStyle}
                >
                  {prop.type}
                </span>

                {/* Heart button */}
                <button
                  className="absolute bottom-4 right-4 w-9 h-9 rounded-full glass-card flex items-center justify-center transition-colors opacity-0 group-hover:opacity-100 duration-300"
                  style={{ color: '#a89a88' }}
                  aria-label={`Save ${prop.name}`}
                >
                  <Heart size={16} />
                </button>

                {/* Price */}
                <div className="absolute bottom-4 left-4">
                  <span className="text-gold-gradient font-display text-2xl font-bold">
                    {prop.price}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-5">
                <h3
                  className="font-display text-xl font-bold mb-1 transition-colors"
                  style={{ color: '#EFEBE0' }}
                >
                  {prop.name}
                </h3>
                <div className="flex items-center gap-1.5 text-sm mb-4" style={{ color: '#a89a88' }}>
                  <MapPin size={14} style={{ color: '#B19079' }} aria-hidden="true" />
                  <span>{prop.location}</span>
                </div>

                {/* Specs */}
                <div className="flex items-center gap-4 pb-4 mb-4" style={{ borderBottom: '1px solid rgba(239,235,224,0.1)' }}>
                  {prop.beds !== null && (
                    <div className="flex items-center gap-1.5 text-sm" style={{ color: '#a89a88' }}>
                      <Bed size={15} style={{ color: '#B19079' }} aria-hidden="true" />
                      <span>{prop.beds} Beds</span>
                    </div>
                  )}
                  {prop.baths !== null && (
                    <div className="flex items-center gap-1.5 text-sm" style={{ color: '#a89a88' }}>
                      <Bath size={15} style={{ color: '#B19079' }} aria-hidden="true" />
                      <span>{prop.baths} Baths</span>
                    </div>
                  )}
                  <div className="flex items-center gap-1.5 text-sm" style={{ color: '#a89a88' }}>
                    <Maximize size={15} style={{ color: '#B19079' }} aria-hidden="true" />
                    <span>{prop.area}</span>
                  </div>
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  className="w-full btn-gold py-2.5 rounded-xl text-sm font-bold relative overflow-hidden flex items-center justify-center gap-2"
                  aria-label={`View details for ${prop.name}`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    <Eye size={16} />
                    View Details
                  </span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="text-center mt-12"
        >
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
            className="btn-outline px-10 py-4 rounded-xl text-base font-bold inline-flex items-center gap-2"
            aria-label="View all properties"
          >
            View All Properties
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
}
