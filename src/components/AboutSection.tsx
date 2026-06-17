import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { CheckCircle2, GraduationCap, Heart, BookOpen } from 'lucide-react';

const credentials = [
  'Ph.D. in Clinical Psychology — University of London',
  'M.Sc. in Cognitive Behavioral Therapy (CBT)',
  'Certified Trauma-Informed Care Specialist',
  'Member, British Psychological Society (BPS)',
];

const highlights = [
  { icon: GraduationCap, label: 'Ph.D. Qualified', desc: 'Top UK Institution' },
  { icon: Heart, label: 'Empathy-First', desc: 'Patient-Centered Care' },
  { icon: BookOpen, label: 'Evidence-Based', desc: 'CBT & Mindfulness' },
];

export default function AboutSection() {
  const sectionRef = useScrollAnimation('fade-in', 0.05);
  const imgRef = useScrollAnimation('fade-left', 0.15);
  const textRef = useScrollAnimation('fade-right', 0.15, 200);

  return (
    <section id="about" className="py-24 lg:py-32" style={{ background: 'white' }}>
      <div className="max-w-7xl mx-auto px-6">

        {/* Section Header */}
        <div ref={sectionRef} className="fade-in text-center mb-16">
          <div className="section-divider mx-auto" />
          <p
            className="text-xs tracking-widest uppercase font-semibold mb-3"
            style={{ color: '#8A9A86', fontFamily: 'Inter, sans-serif' }}
          >
            Meet Your Therapist
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold"
            style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
          >
            About Dr. Amara Khan
          </h2>
        </div>

        {/* Staggered Content */}
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — Image */}
          <div ref={imgRef} className="fade-left">
            <div className="relative">
              {/* Decorative background shapes */}
              <div
                className="absolute -top-4 -left-4 w-24 h-24 rounded-2xl opacity-20"
                style={{ background: '#8A9A86' }}
              />
              <div
                className="absolute -bottom-4 -right-4 w-16 h-16 rounded-full opacity-15"
                style={{ background: '#C9A96E' }}
              />

              {/* Main image */}
              <div className="img-overlay relative z-10" style={{ borderRadius: '1.5rem', overflow: 'hidden' }}>
                <img
                  src="/images/dr-amara-clinic.jpg"
                  alt="Dr. Amara Khan in her clinic"
                  className="w-full object-cover"
                  style={{
                    height: '520px',
                    objectPosition: 'center top',
                    borderRadius: '1.5rem',
                  }}
                />
                {/* Subtle gradient overlay */}
                <div
                  className="absolute inset-0"
                  style={{
                    background: 'linear-gradient(to bottom, transparent 60%, rgba(30,41,59,0.15) 100%)',
                    borderRadius: '1.5rem',
                  }}
                />
              </div>

              {/* Highlight Cards overlaid */}
              <div className="grid grid-cols-3 gap-3 mt-4">
                {highlights.map(({ icon: Icon, label, desc }) => (
                  <div
                    key={label}
                    className="rounded-xl p-3 text-center transition-all duration-300 hover:shadow-md"
                    style={{
                      background: 'rgba(249, 246, 240, 0.9)',
                      border: '1px solid rgba(138, 154, 134, 0.2)',
                    }}
                  >
                    <Icon size={20} className="mx-auto mb-1.5" style={{ color: '#8A9A86' }} />
                    <p className="text-xs font-semibold" style={{ color: '#1E293B' }}>{label}</p>
                    <p className="text-xs mt-0.5" style={{ color: '#64748B' }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right — Text Content */}
          <div ref={textRef} className="fade-right">
            <div className="section-divider" />
            <h3
              className="text-2xl md:text-3xl font-bold mb-2"
              style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
            >
              Healing Minds with Compassion,{' '}
              <span className="italic" style={{ color: '#8A9A86' }}>
                Expertise & Faith
              </span>
            </h3>

            <p
              className="text-base leading-relaxed mb-5 mt-4"
              style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
            >
              Dr. Amara Khan is a highly accomplished Clinical Psychologist with over{' '}
              <strong style={{ color: '#1E293B' }}>12 years of dedicated experience</strong> in
              mental health counseling, trauma recovery, and cognitive behavioral therapy. Holding a
              Ph.D. from one of the UK's leading universities, she brings both academic rigor and
              deep human warmth to every session.
            </p>

            <p
              className="text-base leading-relaxed mb-5"
              style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
            >
              As a Muslim woman herself, Dr. Khan uniquely understands the cultural, spiritual, and
              psychological nuances her clients navigate. She creates a{' '}
              <strong style={{ color: '#1E293B' }}>
                safe, non-judgmental, and culturally sensitive
              </strong>{' '}
              environment where every voice is heard and respected, blending faith-conscious care with
              evidence-based therapeutic models.
            </p>

            <p
              className="text-base leading-relaxed mb-8"
              style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.85' }}
            >
              Her approach integrates Cognitive Behavioral Therapy (CBT), mindfulness-based
              interventions, and trauma-informed care to address a wide spectrum of mental health
              conditions — from everyday anxiety to complex PTSD — always anchored in{' '}
              <strong style={{ color: '#1E293B' }}>
                compassion, dignity, and lasting transformation
              </strong>
              .
            </p>

            {/* Credentials */}
            <div
              className="rounded-2xl p-5 mb-8"
              style={{
                background: 'rgba(138, 154, 134, 0.07)',
                border: '1px solid rgba(138, 154, 134, 0.18)',
              }}
            >
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: '#8A9A86' }}
              >
                Qualifications & Memberships
              </p>
              <div className="space-y-2.5">
                {credentials.map((cred) => (
                  <div key={cred} className="flex items-start gap-2.5">
                    <CheckCircle2
                      size={16}
                      className="flex-shrink-0 mt-0.5"
                      style={{ color: '#8A9A86' }}
                    />
                    <span className="text-sm" style={{ color: '#334155' }}>
                      {cred}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Quote */}
            <blockquote
              className="relative pl-5"
              style={{ borderLeft: '3px solid #8A9A86' }}
            >
              <p
                className="italic text-base"
                style={{
                  fontFamily: 'Cormorant Garamond, serif',
                  color: '#334155',
                  fontSize: '1.15rem',
                  lineHeight: '1.7',
                }}
              >
                "Healing is not a destination — it's a journey we walk together. Every step you
                take toward your well-being is an act of courage."
              </p>
              <footer
                className="mt-2 text-sm font-semibold"
                style={{ color: '#8A9A86' }}
              >
                — Dr. Amara Khan
              </footer>
            </blockquote>
          </div>
        </div>
      </div>
    </section>
  );
}
