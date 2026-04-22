import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const cardVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 120 : -120,
    opacity: 0,
    scale: 0.92,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -120 : 120,
    opacity: 0,
    scale: 0.92,
  }),
};

const cardTransition = {
  duration: 0.48,
  ease: 'easeInOut',
};

function AvatarInitial({ name, size = 'lg' }) {
  const initials = name
    ? name
        .split(' ')
        .map((w) => w[0])
        .slice(0, 2)
        .join('')
        .toUpperCase()
    : '?';

  const sizeClass = size === 'lg' ? 'w-16 h-16 text-xl' : 'w-10 h-10 text-sm';

  return (
    <div
      className={`${sizeClass} rounded-full flex items-center justify-center font-bold text-white select-none shrink-0`}
      style={{
        background:
          'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
        boxShadow: '0 0 18px 3px rgba(21,225,255,0.35)',
      }}
    >
      <span style={{ fontFamily: "'Cairo', sans-serif" }}>{initials}</span>
    </div>
  );
}

function StarRating({ count = 5 }) {
  const StarIcon = Icons?.Star || Icons.HelpCircle;
  return (
    <div className="flex gap-1 justify-center" dir="ltr">
      {Array.from({ length: 5 }).map((_, i) => (
        <StarIcon
          key={i}
          size={16}
          className={i < count ? 'text-[#15e1ff]' : 'text-white/20'}
          fill={i < count ? '#15e1ff' : 'none'}
        />
      ))}
    </div>
  );
}

function TestimonialCard({ testimonial }) {
  const QuoteIcon = Icons?.Quote || Icons.HelpCircle;

  return (
    <div
      className="relative flex flex-col items-center text-center rounded-[20px] overflow-hidden px-8 py-10 md:px-12 md:py-12 gap-6 w-full"
      style={{
        background:
          'linear-gradient(135deg, rgba(255,255,255,0.07) 0%, rgba(21,225,255,0.04) 60%, rgba(122,53,255,0.06) 100%)',
        border: '1px solid rgba(21,225,255,0.18)',
        boxShadow:
          '0 8px 48px 0 rgba(21,225,255,0.08), 0 2px 24px 0 rgba(122,53,255,0.10), inset 0 1px 0 rgba(255,255,255,0.08)',
        backdropFilter: 'blur(18px)',
        WebkitBackdropFilter: 'blur(18px)',
      }}
    >
      <div
        className="absolute top-0 left-0 w-full h-px"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(21,225,255,0.5) 50%, transparent 100%)',
        }}
      />

      <QuoteIcon
        size={32}
        className="text-[#15e1ff] opacity-40 shrink-0"
        strokeWidth={1.5}
      />

      <p
        className="text-white/90 text-lg md:text-xl leading-relaxed italic font-light max-w-xl"
        style={{ fontFamily: "'Tajawal', 'Cairo', sans-serif" }}
      >
        {testimonial.body}
      </p>

      <StarRating count={testimonial.rating ?? 5} />

      <div className="flex flex-col items-center gap-3 mt-2">
        {testimonial.avatar ? (
          <img
            src={testimonial.avatar}
            alt={testimonial.name}
            className="w-16 h-16 rounded-full object-cover"
            style={{
              boxShadow: '0 0 18px 3px rgba(21,225,255,0.28)',
              border: '2px solid rgba(21,225,255,0.4)',
            }}
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
        ) : (
          <AvatarInitial name={testimonial.name} />
        )}
        <div className="flex flex-col items-center gap-1">
          <span
            className="font-semibold text-[#15e1ff] text-base tracking-wide"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            {testimonial.name}
          </span>
          {testimonial.role && (
            <span
              className="text-white/40 text-sm"
              style={{ fontFamily: "'Tajawal', sans-serif" }}
            >
              {testimonial.role}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

export default function TestimonialsSection({ testimonials = [] }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);

  const total = testimonials.length;

  const goTo = useCallback(
    (index, dir) => {
      setDirection(dir);
      setCurrent((index + total) % total);
    },
    [total]
  );

  const goPrev = useCallback(() => {
    goTo(current - 1, -1);
  }, [current, goTo]);

  const goNext = useCallback(() => {
    goTo(current + 1, 1);
  }, [current, goTo]);

  useEffect(() => {
    if (paused || total <= 1) return;
    const interval = setInterval(() => {
      setDirection(1);
      setCurrent((prev) => (prev + 1) % total);
    }, 5000);
    return () => clearInterval(interval);
  }, [paused, total]);

  const ChevronLeft = Icons?.ChevronLeft || Icons.HelpCircle;
  const ChevronRight = Icons?.ChevronRight || Icons.HelpCircle;

  if (!total) return null;

  const visibleIndices = [
    (current - 1 + total) % total,
    current,
    (current + 1) % total,
  ];

  return (
    <section
      dir="rtl"
      className="relative w-full py-20 px-4 md:px-8 overflow-hidden"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      aria-label="آراء العملاء"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div
          className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full opacity-10 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, #15e1ff 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full opacity-8 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, #7a35ff 0%, transparent 70%)',
          }}
        />
      </div>

      <div className="relative z-10 max-w-screen-xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-3 text-center">
          <span
            className="text-xs font-semibold tracking-[0.25em] uppercase text-[#15e1ff] opacity-80"
            style={{ fontFamily: "'Tajawal', sans-serif" }}
          >
            آراء العملاء
          </span>
          <h2
            className="text-3xl md:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: "'Cairo', sans-serif" }}
          >
            ماذا يقول عملاؤنا
          </h2>
          <p
            className="text-white/45 text-base md:text-lg max-w-lg"
            style={{ fontFamily: "'Tajawal', sans-serif" }}
          >
            تجارب حقيقية من مستخدمي منصة خدمتي
          </p>
        </div>

        {total >= 3 ? (
          <div className="w-full flex flex-col items-center gap-8">
            <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-5 md:gap-6 items-stretch">
              {visibleIndices.map((idx, pos) => (
                <motion.div
                  key={`${idx}-${current}`}
                  initial={{ opacity: 0, y: 28, scale: 0.95 }}
                  animate={{
                    opacity: pos === 1 ? 1 : 0.55,
                    y: 0,
                    scale: pos === 1 ? 1 : 0.97,
                  }}
                  transition={{
                    duration: 0.45,
                    ease: 'easeOut',
                    delay: pos * 0.07,
                  }}
                  className={`transition-all duration-300 ${
                    pos === 1 ? 'z-10' : 'z-0'
                  }`}
                >
                  <TestimonialCard testimonial={testimonials[idx]} />
                </motion.div>
              ))}
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={goNext}
                aria-label="السابق"
                className="w-11 h-11 rounded-full flex items-center justify-center text-white/70 hover:text-[#15e1ff] transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(21,225,255,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <ChevronRight size={20} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > current ? 1 : -1)}
                    aria-label={`انتقل إلى الشهادة ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-6 h-2.5 bg-[#15e1ff]'
                        : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    style={
                      i === current
                        ? { boxShadow: '0 0 8px 2px rgba(21,225,255,0.5)' }
                        : {}
                    }
                  />
                ))}
              </div>

              <button
                onClick={goPrev}
                aria-label="التالي"
                className="w-11 h-11 rounded-full flex items-center justify-center text-white/70 hover:text-[#15e1ff] transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(21,225,255,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
        ) : (
          <div className="w-full flex flex-col items-center gap-8">
            <div className="relative w-full max-w-2xl mx-auto" style={{ minHeight: 320 }}>
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current}
                  custom={direction}
                  variants={cardVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={cardTransition}
                  className="w-full"
                >
                  <TestimonialCard testimonial={testimonials[current]} />
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={goNext}
                aria-label="السابق"
                className="w-11 h-11 rounded-full flex items-center justify-center text-white/70 hover:text-[#15e1ff] transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(21,225,255,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <ChevronRight size={20} />
              </button>

              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => goTo(i, i > current ? 1 : -1)}
                    aria-label={`انتقل إلى الشهادة ${i + 1}`}
                    className={`rounded-full transition-all duration-300 ${
                      i === current
                        ? 'w-6 h-2.5 bg-[#15e1ff]'
                        : 'w-2.5 h-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    style={
                      i === current
                        ? { boxShadow: '0 0 8px 2px rgba(21,225,255,0.5)' }
                        : {}
                    }
                  />
                ))}
              </div>

              <button
                onClick={goPrev}
                aria-label="التالي"
                className="w-11 h-11 rounded-full flex items-center justify-center text-white/70 hover:text-[#15e1ff] transition-all duration-200"
                style={{
                  background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(21,225,255,0.2)',
                  backdropFilter: 'blur(8px)',
                }}
              >
                <ChevronLeft size={20} />
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
