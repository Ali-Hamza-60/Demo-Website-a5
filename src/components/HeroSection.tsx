import { useEffect, useRef } from 'react';
import { ArrowRight, Star, ShieldCheck, Award } from 'lucide-react';

export default function HeroSection() {
  const leftRef = useRef<HTMLDivElement>(null);
  const rightRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (leftRef.current) leftRef.current.classList.add('visible');
    }, 200);
    const timer2 = setTimeout(() => {
      if (rightRef.current) rightRef.current.classList.add('visible');
    }, 500);
    return () => { clearTimeout(timer); clearTimeout(timer2); };
  }, []);

  const scrollToContact = () => {
    const el = document.querySelector('#contact');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToAbout = () => {
    const el = document.querySelector('#about');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero-section" id="home">
      <div className="max-w-7xl mx-auto px-6 pt-32 pb-16 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full">

          {/* Left Side */}
          <div ref={leftRef} className="fade-left order-2 lg:order-1">
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium mb-8"
              style={{
                background: 'rgba(138, 154, 134, 0.12)',
                color: '#6B7D67',
                border: '1px solid rgba(138, 154, 134, 0.25)',
                fontFamily: 'Inter, sans-serif',
              }}
            >
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: '#8A9A86' }} />
              Now Accepting New Patients
            </div>

            {/* Main Tagline */}
            <h1
              style={{
                fontFamily: 'Playfair Display, serif',
                color: '#1E293B',
                lineHeight: 1.15,
              }}
              className="text-4xl sm:text-5xl lg:text-[3.4rem] xl:text-[3.75rem] font-bold mb-6"
            >
              Your Mental{' '}
              <span
                className="italic"
                style={{
                  background: 'linear-gradient(135deg, #8A9A86, #6B7D67)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Well-being
              </span>{' '}
              Matters.{' '}
              <span className="block mt-1">Let's Heal Together.</span>
            </h1>

            <p
              className="text-lg leading-relaxed mb-10 max-w-lg"
              style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', fontWeight: 400 }}
            >
              Compassionate, evidence-based psychological care in a safe, non-judgmental space.
              Dr. Amara Khan helps you navigate life's challenges with clarity and confidence.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 mb-12">
              <button onClick={scrollToContact} className="btn-primary text-base px-7 py-4">
                Book an Appointment
                <ArrowRight size={17} />
              </button>
              <button onClick={scrollToAbout} className="btn-secondary text-base px-7 py-4">
                Learn More
              </button>
            </div>

            {/* Trust Indicators */}
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="flex">
                  {[1,2,3,4,5].map(i => (
                    <Star key={i} size={14} fill="#C9A96E" stroke="none" />
                  ))}
                </div>
                <span className="text-sm font-medium" style={{ color: '#334155' }}>
                  5.0 Google Rating
                </span>
              </div>
              <div className="w-px h-4 hidden sm:block" style={{ background: 'rgba(30,41,59,0.15)' }} />
              <div className="flex items-center gap-2">
                <ShieldCheck size={16} style={{ color: '#8A9A86' }} />
                <span className="text-sm" style={{ color: '#64748B' }}>Licensed Psychologist</span>
              </div>
              <div className="w-px h-4 hidden sm:block" style={{ background: 'rgba(30,41,59,0.15)' }} />
              <div className="flex items-center gap-2">
                <Award size={16} style={{ color: '#8A9A86' }} />
                <span className="text-sm" style={{ color: '#64748B' }}>12+ Years Experience</span>
              </div>
            </div>
          </div>

          {/* Right Side — Doctor Image */}
          <div ref={rightRef} className="fade-right order-1 lg:order-2 flex justify-center lg:justify-end">
            <div className="hero-image-frame relative w-full max-w-sm lg:max-w-md xl:max-w-lg">
              {/* Main image */}
              <div
                className="relative z-10 rounded-3xl overflow-hidden"
                style={{
                  boxShadow: '0 30px 80px rgba(30, 41, 59, 0.18)',
                }}
              >
                <img
                  src="/images/dr-amara-hero.jpg"
                  alt="Dr. Amara Khan - Clinical Psychologist"
                  className="w-full object-cover"
                  style={{ height: '560px', objectPosition: 'center top' }}
                />
                {/* Gradient overlay at bottom */}
                <div
                  className="absolute bottom-0 left-0 right-0 h-24"
                  style={{
                    background: 'linear-gradient(to top, rgba(249,246,240,0.4), transparent)',
                  }}
                />
              </div>

              {/* Floating Badge 1 — Experience */}
              <div
                className="absolute -left-6 top-1/4 z-20 floating-badge"
                style={{ animationDelay: '0s' }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #8A9A86, #6B7D67)' }}
                  >
                    <Award size={18} className="text-white" />
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: '#64748B' }}>Experience</p>
                    <p className="text-sm font-bold" style={{ color: '#1E293B' }}>12+ Years</p>
                  </div>
                </div>
              </div>

              {/* Floating Badge 2 — Patients */}
              <div
                className="absolute -right-4 lg:-right-8 top-2/3 z-20 floating-badge"
                style={{ animationDelay: '2s' }}
              >
                <div className="flex items-center gap-2.5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: 'linear-gradient(135deg, #C9A96E, #B8935A)' }}
                  >
                    <span className="text-white text-sm font-bold">2k+</span>
                  </div>
                  <div>
                    <p className="text-xs font-medium" style={{ color: '#64748B' }}>Happy</p>
                    <p className="text-sm font-bold" style={{ color: '#1E293B' }}>Patients</p>
                  </div>
                </div>
              </div>

              {/* Stars floating badge */}
              <div
                className="absolute -right-2 top-8 z-20 floating-badge"
                style={{ animationDelay: '1s', padding: '0.625rem 1rem' }}
              >
                <div className="flex items-center gap-1.5">
                  <div className="flex">
                    {[1,2,3,4,5].map(i => (
                      <Star key={i} size={12} fill="#C9A96E" stroke="none" />
                    ))}
                  </div>
                  <span className="text-xs font-semibold ml-1" style={{ color: '#1E293B' }}>5.0</span>
                </div>
                <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>Google Verified</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Bar */}
      <div className="stats-bar py-5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {[
              { number: '2,000+', label: 'Patients Helped' },
              { number: '12+', label: 'Years Experience' },
              { number: '98%', label: 'Success Rate' },
              { number: '500+', label: 'Community Sessions' },
            ].map((stat, i) => (
              <div key={i} className="text-white">
                <p
                  className="text-2xl font-bold"
                  style={{ fontFamily: 'Cormorant Garamond, serif' }}
                >
                  {stat.number}
                </p>
                <p className="text-xs mt-0.5 opacity-80" style={{ letterSpacing: '0.05em' }}>
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
