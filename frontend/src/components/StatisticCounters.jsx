import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const COUNTERS = [
  {
    key: 'gigs',
    icon: 'Briefcase',
    labelAr: 'خدمة متاحة',
    suffix: '+',
    color: '#15e1ff',
    shadow: '0 0 24px 4px rgba(21,225,255,0.25)',
  },
  {
    key: 'sellers',
    icon: 'Users',
    labelAr: 'بائع نشط',
    suffix: '+',
    color: '#15e1ff',
    shadow: '0 0 24px 4px rgba(21,225,255,0.18)',
  },
  {
    key: 'buyers',
    icon: 'ShoppingBag',
    labelAr: 'مشترٍ موثوق',
    suffix: '+',
    color: '#7a35ff',
    shadow: '0 0 24px 4px rgba(122,53,255,0.22)',
  },
  {
    key: 'orders',
    icon: 'CheckCircle',
    labelAr: 'طلب مكتمل',
    suffix: '+',
    color: '#7a35ff',
    shadow: '0 0 24px 4px rgba(122,53,255,0.18)',
  },
];

function formatArabicNumber(num) {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1).replace('.0', '') + 'م';
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(0) + 'ك';
  }
  return num.toLocaleString('ar-EG');
}

function useAnimatedCount(target, duration, isVisible) {
  const [count, setCount] = useState(0);
  const rafRef = useRef(null);
  const startTimeRef = useRef(null);

  useEffect(() => {
    if (!isVisible) return;
    startTimeRef.current = null;
    const animate = (timestamp) => {
      if (!startTimeRef.current) startTimeRef.current = timestamp;
      const elapsed = timestamp - startTimeRef.current;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));
      if (progress < 1) {
        rafRef.current = requestAnimationFrame(animate);
      } else {
        setCount(target);
      }
    };
    rafRef.current = requestAnimationFrame(animate);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [target, duration, isVisible]);

  return count;
}

function CounterItem({ counter, value, index, isVisible }) {
  const count = useAnimatedCount(value ?? 0, 1800 + index * 200, isVisible);
  const IconComponent = Icons?.[counter.icon] || Icons.HelpCircle;
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!isVisible) return;
    const interval = setInterval(() => {
      setPulse(true);
      setTimeout(() => setPulse(false), 600);
    }, 4000 + index * 700);
    return () => clearInterval(interval);
  }, [isVisible, index]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      transition={{ duration: 0.6, delay: index * 0.13, ease: 'easeOut' }}
      className="flex flex-col items-center gap-3 flex-1 min-w-[140px] px-6 py-2"
    >
      <motion.div
        animate={pulse ? { scale: [1, 1.18, 1] } : { scale: 1 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="flex items-center justify-center w-12 h-12 rounded-2xl mb-1"
        style={{
          background:
            counter.color === '#15e1ff'
              ? 'rgba(21,225,255,0.10)'
              : 'rgba(122,53,255,0.12)',
          boxShadow: counter.shadow,
        }}
      >
        <IconComponent
          size={22}
          strokeWidth={1.8}
          style={{ color: counter.color }}
        />
      </motion.div>

      <motion.span
        key={count}
        animate={pulse ? { scale: [1, 1.06, 1] } : { scale: 1 }}
        transition={{ duration: 0.45, ease: 'easeOut' }}
        className="font-bold text-4xl md:text-5xl leading-none tracking-tight"
        style={{
          fontFamily: "'Tajawal', 'Cairo', sans-serif",
          color: counter.color,
          textShadow: `0 0 18px ${counter.color}88`,
        }}
      >
        {formatArabicNumber(count)}{counter.suffix}
      </motion.span>

      <span
        className="text-sm font-semibold tracking-wide text-center leading-snug"
        style={{
          fontFamily: "'Tajawal', 'Cairo', sans-serif",
          color: 'rgba(255,255,255,0.62)',
          direction: 'rtl',
        }}
      >
        {counter.labelAr}
      </span>

      {pulse && (
        <motion.span
          initial={{ opacity: 0.7, scale: 0.85 }}
          animate={{ opacity: 0, scale: 1.5 }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="absolute w-10 h-10 rounded-full pointer-events-none"
          style={{ background: counter.color, filter: 'blur(8px)' }}
        />
      )}
    </motion.div>
  );
}

function StatisticCounters({ stats }) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(false);

  const resolvedStats = {
    gigs: stats?.gigs ?? 18000,
    sellers: stats?.sellers ?? 4200,
    buyers: stats?.buyers ?? 31000,
    orders: stats?.orders ?? 95000,
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={ref}
      dir="rtl"
      className="w-full max-w-screen-xl mx-auto px-4 md:px-8"
      aria-label="إحصائيات المنصة"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.7, ease: 'easeOut' }}
        className="relative flex flex-col sm:flex-row items-center justify-between gap-6 md:gap-0 rounded-[20px] py-8 px-4 md:px-10 overflow-hidden"
        style={{
          background:
            'linear-gradient(135deg, rgba(21,225,255,0.07) 0%, rgba(17,21,32,0.82) 50%, rgba(122,53,255,0.09) 100%)',
          backdropFilter: 'blur(22px)',
          WebkitBackdropFilter: 'blur(22px)',
          border: '1px solid rgba(21,225,255,0.18)',
          boxShadow:
            '0 0 40px 0 rgba(21,225,255,0.12), 0 0 80px 0 rgba(122,53,255,0.08), 0 8px 32px 0 rgba(0,0,0,0.45)',
        }}
      >
        <div
          className="absolute inset-0 pointer-events-none rounded-[20px]"
          style={{
            background:
              'radial-gradient(ellipse 60% 60% at 15% 50%, rgba(21,225,255,0.06) 0%, transparent 70%), radial-gradient(ellipse 50% 50% at 85% 50%, rgba(122,53,255,0.07) 0%, transparent 70%)',
          }}
        />

        {COUNTERS.map((counter, index) => (
          <div key={counter.key} className="relative flex flex-col items-center flex-1 w-full">
            <CounterItem
              counter={counter}
              value={resolvedStats[counter.key]}
              index={index}
              isVisible={isVisible}
            />
            {index < COUNTERS.length - 1 && (
              <div
                className="hidden sm:block absolute left-0 top-1/2 -translate-y-1/2 h-12 w-px"
                style={{
                  background:
                    'linear-gradient(to bottom, transparent, rgba(21,225,255,0.22), transparent)',
                }}
              />
            )}
          </div>
        ))}
      </motion.div>
    </section>
  );
}

export default StatisticCounters;
