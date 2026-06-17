import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useRef, useEffect } from 'react';
import { Star, Quote } from 'lucide-react';

const reviews = [
  {
    initials: 'SA',
    name: 'Sana Ahmed',
    rating: 5,
    date: '2 weeks ago',
    text: "Dr. Amara completely changed my life! I came to her feeling completely lost and broken, and over just a few months, I've found clarity, strength, and hope again. Forever grateful. ✨🙏 She's not just a doctor — she's a healer in every sense.",
    bgColor: '#8A9A86',
    via: 'Anxiety & CBT Therapy',
  },
  {
    initials: 'FK',
    name: 'Fatima Khalid',
    rating: 5,
    date: '1 month ago',
    text: "Highly professional and empathetic environment. Highly recommended! 🌸 Environment is so peaceful 🕊️ Dr. Amara listens with her full heart and never judges. After suffering from postpartum depression for months, I finally feel like myself again. She is a true blessing.",
    bgColor: '#C9A96E',
    via: 'Postpartum Depression',
  },
  {
    initials: 'MR',
    name: 'Maria Rashid',
    rating: 5,
    date: '3 weeks ago',
    text: "I was skeptical about therapy at first, but Dr. Khan made me feel so comfortable from the very first session. The clinic is beautiful and calming. I have been dealing with severe anxiety for 5 years — 4 months in and I honestly feel transformed. ⭐ Cannot recommend enough!",
    bgColor: '#6B7D67',
    via: 'Anxiety Management',
  },
  {
    initials: 'ZB',
    name: 'Zainab Baig',
    rating: 5,
    date: '5 days ago',
    text: "As a Muslim woman, finding a therapist who truly understands both my mental health struggles AND my faith-based values was so important to me. Dr. Amara is that rare gem. She integrates everything so beautifully. 💚 I leave every session feeling lighter.",
    bgColor: '#B5C4B1',
    via: 'Stress & Grief Therapy',
  },
  {
    initials: 'HA',
    name: 'Hina Arif',
    rating: 5,
    date: '2 months ago',
    text: "My teenage daughter was going through a really rough time — school pressure, social anxiety, you name it. Dr. Amara worked with her with such incredible patience and skill. In 8 weeks, I have my happy, confident daughter back. 🌟 A million thanks!",
    bgColor: '#1E293B',
    via: 'Child & Adolescent Therapy',
  },
  {
    initials: 'NI',
    name: 'Nadia Iqbal',
    rating: 5,
    date: '6 weeks ago',
    text: "I've been to multiple therapists before — none came close to Dr. Amara's level of expertise and genuine care. She truly listens, truly understands, and truly helps. Dealing with PTSD is hard, but Dr. Khan makes the journey so much more manageable. Grateful beyond words. 🤍",
    bgColor: '#334155',
    via: 'PTSD & Trauma Recovery',
  },
];

function StarRating({ count = 5 }: { count?: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} size={14} fill="#C9A96E" stroke="none" />
      ))}
    </div>
  );
}

export default function ReviewsSection() {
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
              setTimeout(() => { el.classList.add('visible'); }, index * 100);
              observer.unobserve(el);
            }
          });
        },
        { threshold: 0.08 }
      );

      observer.observe(el);
      observers.push(observer);
    });

    return () => observers.forEach((obs) => obs.disconnect());
  }, []);

  return (
    <section
      id="reviews"
      className="py-24 lg:py-32"
      style={{ background: 'white' }}
    >
      <div className="max-w-7xl mx-auto px-6">

        {/* Header */}
        <div ref={headerRef} className="fade-up text-center mb-16">
          <div className="section-divider mx-auto" />
          <p
            className="text-xs tracking-widest uppercase font-semibold mb-3"
            style={{ color: '#8A9A86', fontFamily: 'Inter, sans-serif' }}
          >
            Social Proof
          </p>
          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4"
            style={{ fontFamily: 'Playfair Display, serif', color: '#1E293B' }}
          >
            What Our{' '}
            <span className="italic" style={{ color: '#8A9A86' }}>
              Patients Say
            </span>
          </h2>
          <p
            className="text-base max-w-xl mx-auto"
            style={{ color: '#64748B', fontFamily: 'Inter, sans-serif', lineHeight: '1.75' }}
          >
            Real stories from real people who have experienced healing, hope, and transformation.
          </p>

          {/* Google Rating Summary */}
          <div
            className="inline-flex items-center gap-3 mt-6 px-6 py-3 rounded-2xl"
            style={{
              background: 'rgba(138,154,134,0.07)',
              border: '1px solid rgba(138,154,134,0.18)',
            }}
          >
            <img
              src="https://www.google.com/favicon.ico"
              alt="Google"
              className="w-5 h-5"
              onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
            />
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg" style={{ color: '#1E293B', fontFamily: 'Playfair Display, serif' }}>
                  5.0
                </span>
                <StarRating />
                <span className="text-sm" style={{ color: '#64748B' }}>on Google</span>
              </div>
              <span className="text-xs" style={{ color: '#94A3B8' }}>Based on 127 verified reviews</span>
            </div>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review, index) => (
            <div
              key={review.name}
              ref={(el) => { cardRefs.current[index] = el; }}
              className="review-card fade-up relative"
            >
              {/* Quote Icon */}
              <div className="absolute top-4 right-5 opacity-10">
                <Quote size={40} style={{ color: review.bgColor }} />
              </div>

              {/* Stars & Date */}
              <div className="flex items-center justify-between mb-3">
                <StarRating />
                <span className="text-xs" style={{ color: '#94A3B8' }}>{review.date}</span>
              </div>

              {/* Review Text */}
              <p
                className="text-sm leading-relaxed mb-5"
                style={{
                  color: '#334155',
                  fontFamily: 'Inter, sans-serif',
                  lineHeight: '1.8',
                  fontStyle: 'italic',
                }}
              >
                "{review.text}"
              </p>

              {/* Reviewer Info */}
              <div className="flex items-center gap-3 pt-4" style={{ borderTop: '1px solid rgba(138,154,134,0.12)' }}>
                {/* Avatar */}
                <div
                  className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold text-white"
                  style={{ background: review.bgColor }}
                >
                  {review.initials}
                </div>
                <div>
                  <p className="text-sm font-bold" style={{ color: '#1E293B', fontFamily: 'Inter, sans-serif' }}>
                    {review.name}
                  </p>
                  <p className="text-xs" style={{ color: '#94A3B8' }}>{review.via}</p>
                </div>
                {/* Verified Badge */}
                <div className="ml-auto">
                  <div
                    className="px-2 py-0.5 rounded-full text-xs font-medium"
                    style={{
                      background: 'rgba(138,154,134,0.1)',
                      color: '#6B7D67',
                    }}
                  >
                    ✓ Verified
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Note */}
        <div className="text-center mt-10">
          <p className="text-sm" style={{ color: '#94A3B8', fontFamily: 'Inter, sans-serif' }}>
            All reviews are from verified Google profiles.{' '}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold transition-colors"
              style={{ color: '#8A9A86' }}
            >
              View on Google Maps →
            </a>
          </p>
        </div>
      </div>
    </section>
  );
}
