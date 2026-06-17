import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useRef, useEffect } from 'react';
import { Heart, Users, MapPin, Calendar, Star, Tent } from 'lucide-react';

const impactStats = [
  { icon: Users, number: '1,200+', label: 'Survivors Supported' },
  { icon: Heart, number: '18', label: 'Days on Ground' },
  { icon: Tent, number: '5', label: 'Relief Camps Set Up' },
  { icon: Star, number: '100%', label: 'Free of Charge' },
];

const timeline = [
  {
    title: 'Emergency Deployment',
    desc: 'Dr. Khan led a team of 8 mental health professionals deployed within 48 hours of the disaster.',
    color: '#C9A96E',
  },
  {
    title: 'Mental Health Camps',
    desc: 'Established 5 free psychological first-aid camps across the most affected districts.',
    color: '#8A9A86',
  },
  {
    title: 'Group Healing Sessions',
    desc: 'Conducted over 200 group therapy and emotional relief sessions for displaced families.',
    color: '#6B7D67',
  },
  {
    title: 'Children\'s Program',
    desc: 'Specialized trauma-sensitive play therapy provided for 300+ children from affected communities.',
    color: '#B5C4B1',
  },
];

export default function CommunitySection() {
  const headerRef = useScrollAnimation('fade-up', 0.1);
  const statsRef = useRef<(HTMLDivElement | null)[]>([]);
  const timelineRef = useRef<(HTMLDivElement | null)[]>([]);
  const textRef = useScrollAnimation('fade-right', 0.15, 200);
  const leftRef = useScrollAnimation('fade-left', 0.15);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    [...statsRef.current, ...timelineRef.current].forEach((el, index) => {
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setTimeout(() => { el.classList.add('visible'); }, index * 120);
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
      id="community"
      className="community-section py-24 lg:py-32 relative"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* Header */}
        <div ref={headerRef} className="fade-up text-center mb-16">
          <div
            className="section-divider mx-auto"
            style={{ background: 'linear-gradient(90deg, #8A9A86, #B5C4B1)' }}
          />
          <p
            className="text-xs tracking-widest uppercase font-semibold mb-3"
            style={{ color: '#B5C4B1', fontFamily: 'Inter, sans-serif' }}
          >
            Giving Back to Society
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif' }}
          >
            Community Work &{' '}
            <span
              className="italic"
              style={{
                background: 'linear-gradient(135deg, #8A9A86, #B5C4B1)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Recent Impact
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif', lineHeight: '1.75' }}
          >
            Mental health care doesn't stop at clinic walls. Dr. Amara Khan and her dedicated team
            believe in bringing healing to those who need it most.
          </p>
        </div>

        {/* Impact Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-16">
          {impactStats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.label}
                ref={(el) => { statsRef.current[index] = el; }}
                className="fade-up text-center p-6 rounded-2xl"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(138,154,134,0.2)',
                  backdropFilter: 'blur(10px)',
                }}
              >
                <Icon size={22} className="mx-auto mb-3" style={{ color: '#8A9A86' }} />
                <p
                  className="impact-number text-3xl md:text-4xl font-bold mb-1"
                  style={{ fontFamily: 'Cormorant Garamond, serif', color: '#B5C4B1' }}
                >
                  {stat.number}
                </p>
                <p className="text-xs" style={{ color: '#64748B' }}>{stat.label}</p>
              </div>
            );
          })}
        </div>

        {/* Main Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-start">

          {/* Left — Story */}
          <div ref={leftRef} className="fade-left">
            {/* Location & Date Badge */}
            <div className="flex flex-wrap gap-3 mb-6">
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(138, 154, 134, 0.15)',
                  color: '#B5C4B1',
                  border: '1px solid rgba(138,154,134,0.25)',
                }}
              >
                <MapPin size={12} />
                Northern Region, Pakistan
              </div>
              <div
                className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: 'rgba(201, 169, 110, 0.12)',
                  color: '#C9A96E',
                  border: '1px solid rgba(201,169,110,0.2)',
                }}
              >
                <Calendar size={12} />
                August – September 2024
              </div>
            </div>

            <h3
              className="text-2xl md:text-3xl font-bold text-white mb-5"
              style={{ fontFamily: 'Playfair Display, serif', lineHeight: '1.3' }}
            >
              Healing Hearts After the{' '}
              <span className="italic" style={{ color: '#8A9A86' }}>
                Great Floods of 2024
              </span>
            </h3>

            <div className="space-y-4">
              <p
                className="text-base leading-relaxed"
                style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
              >
                When the devastating monsoon floods of August 2024 displaced over{' '}
                <strong className="text-white">500,000 people</strong> across the northern regions,
                Dr. Amara Khan and her team of compassionate mental health professionals did not
                hesitate. Within 48 hours of the disaster, they were on the ground.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
              >
                Working in partnership with local NGOs and the national disaster relief authority,
                the team established{' '}
                <strong className="text-white">5 free mental health camps</strong> across the worst
                affected districts. Over 18 grueling yet profoundly meaningful days, they provided
                psychological first aid, grief counseling, and emotional stabilization to{' '}
                <strong className="text-white">more than 1,200 survivors</strong> — all completely
                free of charge.
              </p>
              <p
                className="text-base leading-relaxed"
                style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
              >
                Special attention was given to the children — the most vulnerable and often most
                forgotten victims of trauma. A dedicated trauma-sensitive play therapy program
                reached over <strong className="text-white">300 children</strong>, giving them safe
                tools to process unimaginable loss and begin to heal.
              </p>
            </div>

            {/* Pull Quote */}
            <div
              className="mt-8 p-5 rounded-2xl relative"
              style={{
                background: 'rgba(138, 154, 134, 0.08)',
                border: '1px solid rgba(138,154,134,0.2)',
              }}
            >
              <div
                className="absolute top-3 left-5 text-5xl leading-none"
                style={{ fontFamily: 'Cormorant Garamond, serif', color: 'rgba(138,154,134,0.25)' }}
              >
                "
              </div>
              <p
                className="italic text-base pl-4 pt-2"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#CBD5E1',
                  fontSize: '1.1rem',
                  lineHeight: '1.7',
                }}
              >
                No one should face trauma alone — especially not those who have lost everything.
                Healing is a fundamental human right, not a privilege.
              </p>
              <p className="mt-3 text-sm font-semibold" style={{ color: '#8A9A86' }}>
                — Dr. Amara Khan, Field Deployment 2024
              </p>
            </div>
          </div>

          {/* Right — Timeline */}
          <div ref={textRef} className="fade-right">
            <h4
              className="text-lg font-bold text-white mb-6"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              Our Deployment Timeline
            </h4>

            <div className="space-y-5">
              {timeline.map((item, index) => (
                <div
                  key={item.title}
                  ref={(el) => { timelineRef.current[index] = el; }}
                  className="fade-up flex gap-4"
                >
                  {/* Line + Dot */}
                  <div className="flex flex-col items-center">
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm"
                      style={{
                        background: `${item.color}22`,
                        border: `2px solid ${item.color}50`,
                        color: item.color,
                        fontFamily: 'Cormorant Garamond, serif',
                        fontSize: '1rem',
                      }}
                    >
                      {index + 1}
                    </div>
                    {index < timeline.length - 1 && (
                      <div
                        className="w-px flex-1 mt-2"
                        style={{ background: 'rgba(138,154,134,0.2)', minHeight: '2rem' }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className="pb-4">
                    <h5
                      className="font-bold text-white mb-1.5"
                      style={{ fontFamily: 'Inter, sans-serif' }}
                    >
                      {item.title}
                    </h5>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: '#94A3B8', lineHeight: '1.7' }}
                    >
                      {item.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Recognition Badges */}
            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {[
                { title: 'NDMA Certified', sub: 'National Disaster Relief Partner' },
                { title: 'UN Recognized', sub: 'Humanitarian Mental Health Initiative' },
              ].map((badge) => (
                <div
                  key={badge.title}
                  className="p-4 rounded-xl"
                  style={{
                    background: 'rgba(138,154,134,0.08)',
                    border: '1px solid rgba(138,154,134,0.18)',
                  }}
                >
                  <p className="text-sm font-bold text-white">{badge.title}</p>
                  <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{badge.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
