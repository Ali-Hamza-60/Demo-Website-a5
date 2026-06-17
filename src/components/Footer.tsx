import { Heart, ArrowUp, Phone, Mail, MapPin } from 'lucide-react';

const footerLinks = {
  Services: [
    'Anxiety Relief',
    'Depression Management',
    'Stress Therapy',
    'Trauma & PTSD',
    'Couples Counseling',
    'Child & Adolescent',
  ],
  'Quick Links': [
    'About Dr. Amara',
    'Our Services',
    'Community Work',
    'Patient Reviews',
    'Book Appointment',
    'Contact Us',
  ],
};

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleNavLink = (label: string) => {
    const map: Record<string, string> = {
      'About Dr. Amara': '#about',
      'Our Services': '#services',
      'Community Work': '#community',
      'Patient Reviews': '#reviews',
      'Book Appointment': '#contact',
      'Contact Us': '#contact',
    };
    const href = map[label] || '#';
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer text-white">
      {/* CTA Strip */}
      <div
        className="py-14"
        style={{
          background: 'linear-gradient(135deg, #8A9A86 0%, #6B7D67 100%)',
        }}
      >
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2
            className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-3"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Ready to Start Your Healing Journey?
          </h2>
          <p
            className="text-base mb-7 opacity-90 max-w-lg mx-auto"
            style={{ color: 'rgba(255,255,255,0.85)', fontFamily: 'Inter, sans-serif' }}
          >
            Take the first step today. Your mental well-being is worth every effort.
          </p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full font-semibold text-base transition-all duration-300 hover:shadow-2xl hover:-translate-y-1"
            style={{
              background: 'white',
              color: '#6B7D67',
              fontFamily: 'Inter, sans-serif',
            }}
          >
            Book an Appointment
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-14" style={{ background: '#0F172A' }}>
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">

            {/* Brand Column */}
            <div className="sm:col-span-2 lg:col-span-1">
              <div className="flex items-center gap-2.5 mb-4">
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg, #8A9A86, #6B7D67)' }}
                >
                  <Heart size={16} className="text-white" fill="white" />
                </div>
                <div>
                  <span
                    className="font-bold text-sm tracking-tight block leading-none text-white"
                    style={{ fontFamily: 'Playfair Display, serif' }}
                  >
                    Dr. Amara Khan
                  </span>
                  <span
                    className="text-xs tracking-widest uppercase"
                    style={{ color: '#8A9A86', fontSize: '0.6rem' }}
                  >
                    Clinical Psychologist
                  </span>
                </div>
              </div>
              <p
                className="text-sm leading-relaxed mb-5"
                style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.8' }}
              >
                Compassionate, evidence-based mental health care rooted in empathy, dignity,
                and faith-conscious healing.
              </p>

              {/* Contact Quick Info */}
              <div className="space-y-2.5">
                {[
                  { icon: Phone, text: '+92 321 456 7890' },
                  { icon: Mail, text: 'appointments@dramarakhan.com' },
                  { icon: MapPin, text: 'F-8 Markaz, Islamabad' },
                ].map(({ icon: Icon, text }) => (
                  <div key={text} className="flex items-center gap-2.5">
                    <Icon size={13} style={{ color: '#8A9A86', flexShrink: 0 }} />
                    <span className="text-xs" style={{ color: '#64748B' }}>{text}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Services Links */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4
                  className="text-sm font-bold mb-4 text-white"
                  style={{ fontFamily: 'Inter, sans-serif', letterSpacing: '0.02em' }}
                >
                  {category}
                </h4>
                <ul className="space-y-2.5">
                  {links.map((link) => (
                    <li key={link}>
                      <button
                        onClick={() => handleNavLink(link)}
                        className="text-sm transition-colors duration-200 text-left"
                        style={{ color: '#64748B', fontFamily: 'Inter, sans-serif' }}
                        onMouseEnter={(e) => {
                          (e.target as HTMLElement).style.color = '#8A9A86';
                        }}
                        onMouseLeave={(e) => {
                          (e.target as HTMLElement).style.color = '#64748B';
                        }}
                      >
                        {link}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Professional Memberships */}
            <div>
              <h4
                className="text-sm font-bold mb-4 text-white"
                style={{ fontFamily: 'Inter, sans-serif' }}
              >
                Memberships
              </h4>
              <div className="space-y-2.5">
                {[
                  'British Psychological Society',
                  'Pakistan Association of Mental Health',
                  'International CBT Association',
                  'EMDR International Association',
                  'WHO Mental Health Network',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2">
                    <div
                      className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                      style={{ background: '#8A9A86' }}
                    />
                    <span className="text-xs" style={{ color: '#64748B', lineHeight: '1.6' }}>
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Divider */}
          <div
            className="border-t pt-7 flex flex-col sm:flex-row items-center justify-between gap-4"
            style={{ borderColor: 'rgba(255,255,255,0.06)' }}
          >
            <p className="text-xs text-center sm:text-left" style={{ color: '#475569' }}>
              © 2025 Dr. Amara Khan — Clinical Psychologist. All rights reserved.
              All content is for informational purposes only and is not a substitute for professional
              medical advice.
            </p>
            <div className="flex items-center gap-4">
              <span className="text-xs" style={{ color: '#475569' }}>
                Made with{' '}
                <Heart size={10} className="inline" style={{ color: '#8A9A86' }} fill="#8A9A86" />{' '}
                for mental wellness
              </span>
              <button
                onClick={scrollToTop}
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:shadow-lg"
                style={{
                  background: 'rgba(138,154,134,0.15)',
                  border: '1px solid rgba(138,154,134,0.25)',
                }}
                aria-label="Scroll to top"
              >
                <ArrowUp size={14} style={{ color: '#8A9A86' }} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
