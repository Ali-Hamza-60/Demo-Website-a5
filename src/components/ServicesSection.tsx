import { useRef, useEffect } from 'react';
import {
  Brain,
  Sun,
  Wind,
  Users,
  Sparkles,
  HeartHandshake,
  Moon,
  Baby,
  Puzzle,
} from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

const services = [
  {
    icon: Brain,
    title: 'Anxiety & Panic Relief',
    description:
      'Specialized CBT-based interventions to reduce anxiety, manage panic attacks, and restore a sense of calm control in daily life.',
    tag: 'Most Requested',
    tagColor: '#C9A96E',
  },
  {
    icon: Sun,
    title: 'Depression Management',
    description:
      'Compassionate, evidence-based therapy to identify root causes of depression, rebuild hope, and develop sustainable coping strategies.',
    tag: null,
    tagColor: null,
  },
  {
    icon: Wind,
    title: 'Stress & Burnout Therapy',
    description:
      'Targeted techniques for chronic stress, workplace burnout, and emotional exhaustion — restoring balance and vitality to your life.',
    tag: null,
    tagColor: null,
  },
  {
    icon: HeartHandshake,
    title: 'Trauma & PTSD Recovery',
    description:
      'Trauma-informed, gentle therapeutic approaches including EMDR and narrative therapy to help survivors reclaim their sense of safety.',
    tag: 'Specialized',
    tagColor: '#8A9A86',
  },
  {
    icon: Users,
    title: 'Couples & Relationship',
    description:
      'Structured sessions for couples and families to rebuild communication, resolve conflict, and deepen emotional connection.',
    tag: null,
    tagColor: null,
  },
  {
    icon: Moon,
    title: 'Grief & Loss Support',
    description:
      'Gentle, supportive counseling for those navigating bereavement, profound loss, and the complex emotions that follow.',
    tag: null,
    tagColor: null,
  },
  {
    icon: Sparkles,
    title: 'Mindfulness & Wellness',
    description:
      'Mindfulness-based stress reduction (MBSR), meditation, and holistic well-being programs tailored to your personal goals.',
    tag: null,
    tagColor: null,
  },
  {
    icon: Baby,
    title: 'Perinatal Mental Health',
    description:
      'Sensitive, specialized support for new and expecting mothers experiencing postpartum anxiety, depression, or identity shifts.',
    tag: null,
    tagColor: null,
  },
  {
    icon: Puzzle,
    title: 'Child & Adolescent',
    description:
      'Age-appropriate therapy for children and teenagers facing emotional difficulties, school pressures, and developmental challenges.',
    tag: null,
    tagColor: null,
  },
];

export default function ServicesSection() {
  const headerRef = useScrollAnimation('fade-up', 0.1);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    cardRefs.current.forEach((el, index) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => {
                el.classList.add('visible');
              }, (index % 3) * 120);
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.1 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <section
      id="services"
      className="py-24 lg:py-32"
      style={{ background: 'var(--color-cream)' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={headerRef} className="fade-up text-center mb-16">
          <div className="section-divider mx-auto" />
          <p
            className="text-xs tracking-widest uppercase font-semibold mb-3"
            style={{ color: '#8A9A86', fontFamily: 'Inter, sans-serif' }}
          >
            What We Offer
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
          >
            Specialized Counseling{' '}
            <span className="italic" style={{ color: '#8A9A86' }}>
              Services
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.75' }}
          >
            Every mind is unique. Dr. Amara Khan offers a full spectrum of evidence-based
            psychological services, tailored to your individual needs and cultural context.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={service.title}
                ref={(el) => { cardRefs.current[index] = el; }}
                className="service-card fade-up"
              >
                {/* Tag */}
                {service.tag && (
                  <div
                    className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold mb-3"
                    style={{
                      background: `${service.tagColor}18`,
                      color: service.tagColor || '#8A9A86',
                      border: `1px solid ${service.tagColor}30`,
                    }}
                  >
                    {service.tag}
                  </div>
                )}

                {/* Icon */}
                <div className="service-icon">
                  <Icon size={24} style={{ color: '#8A9A86' }} />
                </div>

                {/* Title */}
                <h3
                  className="text-lg font-bold mb-2"
                  style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
                >
                  {service.title}
                </h3>

                {/* Description */}
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.75' }}
                >
                  {service.description}
                </p>

                {/* Learn more link */}
                <button
                  onClick={() => {
                    const el = document.querySelector('#contact');
                    if (el) el.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="mt-4 text-sm font-semibold flex items-center gap-1 transition-all duration-200 hover:gap-2"
                  style={{ color: '#8A9A86', fontFamily: 'Inter, sans-serif' }}
                >
                  Learn More
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M5 12h14M12 5l7 7-7 7" />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-14">
          <p
            className="text-sm mb-5"
            style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif' }}
          >
            Not sure which service is right for you?
          </p>
          <button
            onClick={() => {
              const el = document.querySelector('#contact');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="btn-primary px-8 py-4"
          >
            Request a Free Consultation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
