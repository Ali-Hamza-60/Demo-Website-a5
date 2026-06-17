import { useState, FormEvent } from 'react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Send,
  CheckCircle2,
} from 'lucide-react';

// Social SVG Icons
const InstagramIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
  </svg>
);
const FacebookIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
  </svg>
);
const LinkedinIcon = () => (
  <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>
  </svg>
);

const clinicHours = [
  { day: 'Monday – Thursday', time: '9:00 AM – 7:00 PM' },
  { day: 'Friday', time: '9:00 AM – 1:00 PM', note: 'Jumu\'ah Break 12–2 PM' },
  { day: 'Saturday', time: '10:00 AM – 5:00 PM' },
  { day: 'Sunday', time: 'Closed', closed: true },
];

export default function ContactSection() {
  const headerRef = useScrollAnimation('fade-up', 0.1);
  const leftRef = useScrollAnimation('fade-left', 0.12);
  const rightRef = useScrollAnimation('fade-right', 0.12, 200);
  const mapRef = useScrollAnimation('fade-up', 0.1, 300);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    preferredTime: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1800);
  };

  return (
    <section id="contact" className="py-24 lg:py-32" style={{ background: 'var(--color-cream)' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={headerRef} className="fade-up text-center mb-16">
          <div className="section-divider mx-auto" />
          <p
            className="text-xs tracking-widest uppercase font-semibold mb-3"
            style={{ color: '#8A9A86', fontFamily: 'Inter, sans-serif' }}
          >
            Get In Touch
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
          >
            Begin Your{' '}
            <span className="italic" style={{ color: '#8A9A86' }}>
              Healing Journey
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.75' }}
          >
            Take the first step. Reach out to book an appointment or ask any questions —
            our team responds warmly within 24 hours.
          </p>
        </div>

        {/* Form + Info Grid */}
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 mb-12">

          {/* Left — Contact Info */}
          <div ref={leftRef} className="fade-left space-y-6">

            {/* Contact Details */}
            <div
              className="p-7 rounded-2xl"
              style={{
                background: 'white',
                border: '1px solid rgba(138,154,134,0.15)',
              }}
            >
              <h3
                className="text-xl font-bold mb-5"
                style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
              >
                Contact Details
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: Phone,
                    label: 'Phone',
                    value: '+92 321 456 7890',
                    href: 'tel:+923214567890',
                  },
                  {
                    icon: Mail,
                    label: 'Email',
                    value: 'appointments@dramarakhan.com',
                    href: 'mailto:appointments@dramarakhan.com',
                  },
                  {
                    icon: MapPin,
                    label: 'Address',
                    value: 'Suite 4B, Wellness Plaza, F-8 Markaz, Islamabad, Pakistan',
                    href: '#',
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-3.5">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: 'rgba(138,154,134,0.1)' }}
                    >
                      <Icon size={17} style={{ color: '#8A9A86' }} />
                    </div>
                    <div>
                      <p className="text-xs font-semibold mb-0.5" style={{ color: '#94A3B8' }}>{label}</p>
                      <a
                        href={href}
                        className="text-sm font-medium transition-colors hover:text-[#8A9A86]"
                        style={{ color: '#334155', fontFamily: 'Inter, sans-serif' }}
                      >
                        {value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Clinic Hours */}
            <div
              className="p-7 rounded-2xl"
              style={{
                background: 'white',
                border: '1px solid rgba(138,154,134,0.15)',
              }}
            >
              <div className="flex items-center gap-2.5 mb-5">
                <Clock size={18} style={{ color: '#8A9A86' }} />
                <h3
                  className="text-xl font-bold"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
                >
                  Clinic Hours
                </h3>
              </div>
              <div className="space-y-3">
                {clinicHours.map(({ day, time, note, closed }) => (
                  <div
                    key={day}
                    className="flex items-start justify-between py-2.5 px-3 rounded-lg"
                    style={{
                      background: closed ? 'rgba(239,68,68,0.04)' : 'rgba(138,154,134,0.05)',
                    }}
                  >
                    <span
                      className="text-sm font-medium"
                      style={{ color: '#334155', fontFamily: 'Inter, sans-serif' }}
                    >
                      {day}
                    </span>
                    <div className="text-right">
                      <span
                        className="text-sm font-semibold"
                        style={{
                          color: closed ? '#EF4444' : '#8A9A86',
                          fontFamily: 'Inter, sans-serif',
                        }}
                      >
                        {time}
                      </span>
                      {note && (
                        <p className="text-xs mt-0.5" style={{ color: '#94A3B8' }}>{note}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div
              className="p-5 rounded-2xl"
              style={{
                background: 'white',
                border: '1px solid rgba(138,154,134,0.15)',
              }}
            >
              <p className="text-sm font-semibold mb-4" style={{ color: '#1E293B' }}>
                Follow Dr. Amara Khan
              </p>
              <div className="flex gap-3">
                {[
                  { icon: InstagramIcon, label: 'Instagram', color: '#E1306C' },
                  { icon: FacebookIcon, label: 'Facebook', color: '#1877F2' },
                  { icon: LinkedinIcon, label: 'LinkedIn', color: '#0A66C2' },
                ].map(({ icon: Icon, label, color }) => (
                  <a
                    key={label}
                    href="#"
                    aria-label={label}
                    className="w-10 h-10 rounded-xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-md"
                    style={{ background: `${color}12`, border: `1px solid ${color}25` }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${color}22`;
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.background = `${color}12`;
                    }}
                  >
                    <Icon />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Appointment Form */}
          <div ref={rightRef} className="fade-right">
            <div
              className="p-7 lg:p-9 rounded-2xl"
              style={{
                background: 'white',
                border: '1px solid rgba(138,154,134,0.15)',
                boxShadow: '0 10px 40px rgba(30,41,59,0.06)',
              }}
            >
              {!submitted ? (
                <>
                  <h3
                    className="text-xl font-bold mb-1"
                    style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
                  >
                    Book an Appointment
                  </h3>
                  <p className="text-sm mb-6" style={{ color: '#94A3B8' }}>
                    Fill in the form below and we'll confirm your slot within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="name"
                          className="block text-xs font-semibold mb-1.5"
                          style={{ color: '#334155' }}
                        >
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          required
                          placeholder="Your full name"
                          value={formData.name}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="phone"
                          className="block text-xs font-semibold mb-1.5"
                          style={{ color: '#334155' }}
                        >
                          Phone Number *
                        </label>
                        <input
                          type="tel"
                          id="phone"
                          name="phone"
                          required
                          placeholder="+92 300 000 0000"
                          value={formData.phone}
                          onChange={handleChange}
                          className="form-input"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: '#334155' }}
                      >
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={handleChange}
                        className="form-input"
                      />
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="service"
                          className="block text-xs font-semibold mb-1.5"
                          style={{ color: '#334155' }}
                        >
                          Service Needed
                        </label>
                        <select
                          id="service"
                          name="service"
                          value={formData.service}
                          onChange={handleChange}
                          className="form-input"
                          style={{ cursor: 'pointer' }}
                        >
                          <option value="">Select a service</option>
                          <option value="anxiety">Anxiety & Panic Relief</option>
                          <option value="depression">Depression Management</option>
                          <option value="stress">Stress & Burnout Therapy</option>
                          <option value="trauma">Trauma & PTSD Recovery</option>
                          <option value="couples">Couples & Relationship</option>
                          <option value="grief">Grief & Loss Support</option>
                          <option value="mindfulness">Mindfulness & Wellness</option>
                          <option value="perinatal">Perinatal Mental Health</option>
                          <option value="child">Child & Adolescent</option>
                          <option value="other">Other / Not Sure</option>
                        </select>
                      </div>
                      <div>
                        <label
                          htmlFor="preferredTime"
                          className="block text-xs font-semibold mb-1.5"
                          style={{ color: '#334155' }}
                        >
                          Preferred Time
                        </label>
                        <select
                          id="preferredTime"
                          name="preferredTime"
                          value={formData.preferredTime}
                          onChange={handleChange}
                          className="form-input"
                          style={{ cursor: 'pointer' }}
                        >
                          <option value="">Any time</option>
                          <option value="morning">Morning (9AM – 12PM)</option>
                          <option value="afternoon">Afternoon (12PM – 4PM)</option>
                          <option value="evening">Evening (4PM – 7PM)</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-xs font-semibold mb-1.5"
                        style={{ color: '#334155' }}
                      >
                        Brief Message (Optional)
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        rows={4}
                        placeholder="Tell us a little about what you're going through or any specific concerns..."
                        value={formData.message}
                        onChange={handleChange}
                        className="form-input resize-none"
                      />
                    </div>

                    {/* Privacy Note */}
                    <p className="text-xs" style={{ color: '#94A3B8' }}>
                      🔒 Your information is completely confidential and protected under professional
                      clinical ethics.
                    </p>

                    <button
                      type="submit"
                      disabled={loading}
                      className="btn-primary w-full justify-center py-4 text-base"
                      style={{ opacity: loading ? 0.8 : 1 }}
                    >
                      {loading ? (
                        <>
                          <svg className="animate-spin" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <circle cx="12" cy="12" r="10" strokeOpacity="0.25" />
                            <path d="M12 2a10 10 0 0 1 10 10" strokeLinecap="round" />
                          </svg>
                          Sending Request...
                        </>
                      ) : (
                        <>
                          Send Appointment Request
                          <Send size={16} />
                        </>
                      )}
                    </button>
                  </form>
                </>
              ) : (
                /* Success State */
                <div className="text-center py-8">
                  <div
                    className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-5"
                    style={{ background: 'rgba(138,154,134,0.12)' }}
                  >
                    <CheckCircle2 size={32} style={{ color: '#8A9A86' }} />
                  </div>
                  <h3
                    className="text-2xl font-bold mb-3"
                    style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
                  >
                    Request Received! ✨
                  </h3>
                  <p className="text-base mb-2" style={{ color: '#64748B' }}>
                    Thank you, <strong>{formData.name}</strong>. Your appointment request has been
                    sent to Dr. Amara's clinic.
                  </p>
                  <p className="text-sm" style={{ color: '#94A3B8' }}>
                    Our team will contact you within 24 hours to confirm your session.
                    We look forward to beginning this journey with you. 🌿
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="mt-6 btn-secondary text-sm"
                  >
                    Submit Another Request
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Google Maps Embed */}
        <div ref={mapRef} className="fade-up">
          <div className="map-container" style={{ height: '380px' }}>
            <iframe
              title="Dr. Amara Khan Clinic Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3318.9454782088037!2d73.04960671571!3d33.72148688070!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38dfbf90b8d4c5eb%3A0x9f1b4c2b6df2a50f!2sF-8%20Markaz%2C%20Islamabad%2C%20Islamabad%20Capital%20Territory%2C%20Pakistan!5e0!3m2!1sen!2s!4v1699999999999!5m2!1sen!2s"
              width="100%"
              height="100%"
              style={{ border: 0, display: 'block' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
          <p
            className="text-center text-sm mt-3"
            style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif' }}
          >
            <MapPin size={13} className="inline mr-1" style={{ color: '#8A9A86' }} />
            Suite 4B, Wellness Plaza, F-8 Markaz, Islamabad · Ample parking available
          </p>
        </div>
      </div>
    </section>
  );
}
