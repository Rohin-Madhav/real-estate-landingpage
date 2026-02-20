import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { MapPin, Phone, Mail, Send, CheckCircle, Clock, Building } from 'lucide-react';

const contactInfo = [
  {
    icon: MapPin,
    label: 'Office Address',
    lines: ['150 Park Avenue, Suite 3200', 'New York, NY 10017, USA'],
    iconColor: '#B19079',
    bg: 'rgba(177,144,121,0.1)',
  },
  {
    icon: Phone,
    label: 'Phone Number',
    lines: ['+1 (800) 555-NEST', '+1 (212) 555-9870'],
    iconColor: '#C9A990',
    bg: 'rgba(201,169,144,0.1)',
  },
  {
    icon: Mail,
    label: 'Email Address',
    lines: ['hello@urbannest.com', 'invest@urbannest.com'],
    iconColor: '#EFEBE0',
    bg: 'rgba(239,235,224,0.06)',
  },
  {
    icon: Clock,
    label: 'Working Hours',
    lines: ['Mon–Fri: 9:00 AM – 7:00 PM', 'Sat–Sun: 10:00 AM – 5:00 PM'],
    iconColor: '#d8cfc0',
    bg: 'rgba(216,207,192,0.07)',
  },
];

const inputClass = `w-full rounded-xl px-4 py-3 text-sm transition-all duration-300`

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1800);
  };

  const fieldStyle = {
    background: 'rgba(239,235,224,0.05)',
    border: '1px solid rgba(239,235,224,0.1)',
    color: '#EFEBE0',
  };

  return (
    <section id="contact" className="py-24 px-4 sm:px-6 relative overflow-hidden" aria-labelledby="contact-title">
      <div className="absolute top-0 left-0 right-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(177,144,121,0.3), transparent)' }} />
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -bottom-20 -left-20 w-96 h-96 rounded-full blur-3xl"
          style={{ background: 'rgba(177,144,121,0.04)' }} />
        <div className="absolute top-1/4 -right-20 w-80 h-80 rounded-full blur-3xl"
          style={{ background: 'rgba(239,235,224,0.03)' }} />
      </div>

      <div className="max-w-7xl mx-auto relative z-10" ref={ref}>
        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }} className="text-center mb-14">
          <span className="inline-block text-sm font-bold tracking-[0.3em] uppercase mb-4" style={{ color: '#B19079' }}>
            Get in Touch
          </span>
          <h2 id="contact-title"
            className="font-display text-4xl sm:text-5xl font-bold mb-4 section-title-underline"
            style={{ color: '#EFEBE0' }}>
            Contact Us
          </h2>
          <p className="text-lg max-w-xl mx-auto" style={{ color: '#a89a88' }}>
            Have a question or ready to start your real estate journey? We'd love to hear from you.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Left: Contact Info + Map */}
          <motion.div initial={{ opacity: 0, x: -40 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}>
            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {contactInfo.map((info, i) => (
                <motion.div key={info.label}
                  initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                  className="glass-card rounded-xl p-5 group hover:scale-[1.02] transition-all duration-300"
                  style={{ background: info.bg }}>
                  <div className="w-10 h-10 rounded-lg flex items-center justify-center mb-3 feature-icon">
                    <info.icon size={18} style={{ color: info.iconColor }} aria-hidden="true" />
                  </div>
                  <div className="text-xs font-semibold uppercase tracking-wide mb-1" style={{ color: '#7a5b47' }}>
                    {info.label}
                  </div>
                  {info.lines.map((line, j) => (
                    <p key={j} className="text-sm leading-relaxed" style={{ color: '#d8cfc0' }}>{line}</p>
                  ))}
                </motion.div>
              ))}
            </div>

            {/* Map Embed */}
            <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="rounded-2xl overflow-hidden glass-card h-72 relative group"
              aria-label="Map of UrbanNest Realty office location"
              style={{ border: '1px solid rgba(239,235,224,0.1)' }}>
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3022.3156!2d-73.9749!3d40.7549!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c259a9b3117469%3A0xd134e199a405a163!2sPark%20Avenue%2C%20New%20York%2C%20NY!5e0!3m2!1sen!2sus!4v1700000000!5m2!1sen!2sus"
                title="UrbanNest Realty Office Location"
                className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-700"
                style={{ filter: 'sepia(40%) hue-rotate(10deg) saturate(0.7)', border: 0 }}
                allowFullScreen loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              />
              <div className="absolute inset-0 pointer-events-none rounded-2xl"
                style={{ border: '1px solid rgba(177,144,121,0.2)' }} />
            </motion.div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div initial={{ opacity: 0, x: 40 }} animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}>
            <div className="glass-card rounded-2xl p-8" style={{ border: '1px solid rgba(239,235,224,0.08)' }}>
              {!submitted ? (
                <>
                  <div className="flex items-center gap-3 mb-7">
                    <div className="w-10 h-10 btn-gold rounded-xl flex items-center justify-center">
                      <Building size={18} style={{ color: '#1C1108' }} aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg" style={{ color: '#EFEBE0' }}>Send Us a Message</h3>
                      <p className="text-sm" style={{ color: '#7a5b47' }}>We'll respond within 24 hours</p>
                    </div>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                          style={{ color: '#a89a88' }}>Full Name *</label>
                        <input id="contact-name" type="text" name="name" required
                          value={form.name} onChange={handleChange} placeholder="John Smith"
                          className={inputClass} style={fieldStyle} autoComplete="name" />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                          style={{ color: '#a89a88' }}>Email *</label>
                        <input id="contact-email" type="email" name="email" required
                          value={form.email} onChange={handleChange} placeholder="john@example.com"
                          className={inputClass} style={fieldStyle} autoComplete="email" />
                      </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-phone" className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                          style={{ color: '#a89a88' }}>Phone Number</label>
                        <input id="contact-phone" type="tel" name="phone"
                          value={form.phone} onChange={handleChange} placeholder="+1 (555) 000-0000"
                          className={inputClass} style={fieldStyle} autoComplete="tel" />
                      </div>
                      <div>
                        <label htmlFor="contact-subject" className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                          style={{ color: '#a89a88' }}>Subject</label>
                        <select id="contact-subject" name="subject" value={form.subject} onChange={handleChange}
                          className={inputClass + ' cursor-pointer'} style={{ ...fieldStyle }}>
                          <option value="" style={{ background: '#221912' }}>Select Subject</option>
                          <option style={{ background: '#221912' }}>Buy a Property</option>
                          <option style={{ background: '#221912' }}>Sell a Property</option>
                          <option style={{ background: '#221912' }}>Investment Advice</option>
                          <option style={{ background: '#221912' }}>Schedule Viewing</option>
                          <option style={{ background: '#221912' }}>General Inquiry</option>
                        </select>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-semibold uppercase tracking-wide mb-1.5"
                        style={{ color: '#a89a88' }}>Message *</label>
                      <textarea id="contact-message" name="message" required rows={5}
                        value={form.message} onChange={handleChange}
                        placeholder="Tell us about your property requirements..."
                        className={inputClass + ' resize-none'} style={fieldStyle} />
                    </div>

                    <motion.button type="submit" disabled={loading}
                      whileHover={{ scale: loading ? 1 : 1.03 }} whileTap={{ scale: 0.97 }}
                      className="w-full btn-gold py-4 rounded-xl font-bold text-sm relative overflow-hidden flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                      aria-label="Submit contact form">
                      <span className="relative z-10 flex items-center gap-2">
                        {loading ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                              className="w-5 h-5 border-2 rounded-full"
                              style={{ borderColor: 'rgba(28,17,8,0.3)', borderTopColor: '#1C1108' }} />
                            Sending...
                          </>
                        ) : (
                          <><Send size={18} /> Send Message</>
                        )}
                      </span>
                    </motion.button>

                    <p className="text-xs text-center" style={{ color: '#5e4434' }}>
                      By submitting, you agree to our{' '}
                      <a href="#" style={{ color: '#B19079' }} className="hover:underline">Privacy Policy</a>
                      {' '}and{' '}
                      <a href="#" style={{ color: '#B19079' }} className="hover:underline">Terms of Service</a>.
                    </p>
                  </form>
                </>
              ) : (
                <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }} className="text-center py-10">
                  <div className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(177,144,121,0.15)' }}>
                    <CheckCircle size={40} style={{ color: '#B19079' }} />
                  </div>
                  <h3 className="font-display text-2xl font-bold mb-3" style={{ color: '#EFEBE0' }}>Message Sent!</h3>
                  <p className="mb-6" style={{ color: '#a89a88' }}>
                    Thank you for reaching out. Our team will get back to you within 24 hours.
                  </p>
                  <motion.button whileHover={{ scale: 1.05 }}
                    onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                    className="btn-gold px-8 py-3 rounded-xl text-sm font-bold relative overflow-hidden">
                    <span className="relative z-10">Send Another Message</span>
                  </motion.button>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
