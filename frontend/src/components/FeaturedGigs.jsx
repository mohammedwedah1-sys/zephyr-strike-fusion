import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';

const fake = {
  gigTitle: () => faker?.commerce?.productName?.() ?? 'Professional Service',
  sellerName: () => faker?.internet?.userName?.() ?? 'seller',
  rating: () => parseFloat((faker?.number?.float?.({ min: 4.0, max: 5.0, fractionDigits: 1 }) ?? 4.5).toFixed(1)),
  reviewCount: () => faker?.number?.int?.({ min: 12, max: 480 }) ?? 50,
  price: () => faker?.number?.int?.({ min: 2000, max: 85000 }) ?? 10000,
  watching: () => faker?.number?.int?.({ min: 2, max: 47 }) ?? 5,
  category: () => faker?.helpers?.arrayElement?.(['تصميم جرافيك', 'برمجة وتقنية', 'كتابة وترجمة', 'تسويق رقمي', 'تصوير ومونتاج', 'صوت وموسيقى']) ?? 'خدمة رقمية',
  badge: () => faker?.helpers?.arrayElement?.(['مميز', 'الأكثر طلباً', 'جديد', 'موصى به']) ?? 'مميز',
  deliveryDays: () => faker?.number?.int?.({ min: 1, max: 7 }) ?? 3,
};

const BADGE_STYLES = {
  'مميز': 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
  'الأكثر طلباً': 'bg-purple-500/20 text-purple-300 border-purple-500/40',
  'جديد': 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  'موصى به': 'bg-amber-500/20 text-amber-300 border-amber-500/40',
};

const GIG_IMAGES = [
  'https://images.pexels.com/photos/36353350/pexels-photo-36353350.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/34803986/pexels-photo-34803986.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/7784319/pexels-photo-7784319.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/15635241/pexels-photo-15635241.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/31718971/pexels-photo-31718971.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/11044640/pexels-photo-11044640.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/26576975/pexels-photo-26576975.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
  'https://images.pexels.com/photos/6406691/pexels-photo-6406691.jpeg?auto=compress&cs=tinysrgb&dpr=2&h=650&w=940',
];

const generateGigs = () =>
  Array.from({ length: 8 }, (_, i) => ({
    id: faker?.string?.uuid?.() ?? `gig-${i}`,
    title: fake.gigTitle(),
    sellerName: fake.sellerName(),
    category: fake.category(),
    badge: fake.badge(),
    rating: fake.rating(),
    reviewCount: fake.reviewCount(),
    price: fake.price(),
    watching: fake.watching(),
    deliveryDays: fake.deliveryDays(),
    image: GIG_IMAGES[i % GIG_IMAGES.length],
    avatar: `https://placehold.co/150x150/1a2035/15e1ff?text=${String.fromCharCode(65 + i)}`,
  }));

const SkeletonCard = () => (
  <div className="flex-shrink-0 w-72 md:w-80 rounded-[20px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md">
    <div className="aspect-[4/3] w-full bg-white/10 animate-pulse" />
    <div className="p-5 space-y-3">
      <div className="h-3 w-20 rounded-full bg-white/10 animate-pulse" />
      <div className="h-4 w-full rounded-full bg-white/10 animate-pulse" />
      <div className="h-4 w-3/4 rounded-full bg-white/10 animate-pulse" />
      <div className="flex items-center justify-between pt-2">
        <div className="h-3 w-24 rounded-full bg-white/10 animate-pulse" />
        <div className="h-6 w-20 rounded-full bg-white/10 animate-pulse" />
      </div>
      <div className="flex items-center justify-between border-t border-white/10 pt-3">
        <div className="h-3 w-16 rounded-full bg-white/10 animate-pulse" />
        <div className="h-8 w-24 rounded-full bg-white/10 animate-pulse" />
      </div>
    </div>
  </div>
);

const StarIcon = Icons?.Star || Icons?.HelpCircle;
const ClockIcon = Icons?.Clock || Icons?.HelpCircle;
const ChevronLeftIcon = Icons?.ChevronLeft || Icons?.HelpCircle;
const ChevronRightIcon = Icons?.ChevronRight || Icons?.HelpCircle;
const EyeIcon = Icons?.Eye || Icons?.HelpCircle;

const GigCard = ({ gig, index }) => {
  const [imgError, setImgError] = useState(false);
  const [hovered, setHovered] = useState(false);

  const badgeClass = BADGE_STYLES[gig.badge] ?? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40';

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: 'easeOut' }}
      className="flex-shrink-0 w-72 md:w-80 rounded-[20px] overflow-hidden border border-white/10 bg-white/5 backdrop-blur-md cursor-pointer group"
      style={{}}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <motion.div
        animate={hovered ? { boxShadow: '0 0 32px 4px rgba(21,225,255,0.18), 0 0 64px 8px rgba(122,53,255,0.12)' } : { boxShadow: '0 0 0px rgba(21,225,255,0)' }}
        transition={{ duration: 0.3 }}
        className="rounded-[20px] overflow-hidden"
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          {!imgError ? (
            <img
              src={gig.image}
              alt={gig.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              onError={(e) => { setImgError(true); }}
            />
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-cyan-900/40 to-purple-900/40 flex items-center justify-center">
              <span className="text-4xl text-white/20 font-bold">{gig.title.charAt(0)}</span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#111520]/80 via-transparent to-transparent" />
          <div className="absolute inset-0 rounded-t-[20px] border border-cyan-400/10 group-hover:border-cyan-400/40 transition-all duration-300 pointer-events-none"
            style={hovered ? { boxShadow: 'inset 0 0 20px rgba(21,225,255,0.08)' } : {}}
          />
          <span className={`absolute top-3 end-3 text-xs font-semibold px-2.5 py-1 rounded-full border backdrop-blur-sm ${badgeClass}`}>
            {gig.badge}
          </span>
          <div className="absolute bottom-3 start-3 flex items-center gap-1.5">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span className="text-xs text-white/80 font-medium">{gig.watching} يشاهد الآن</span>
          </div>
        </div>

        <div className="p-5 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs text-cyan-400/80 font-medium tracking-wide">{gig.category}</span>
            <div className="flex items-center gap-1 text-amber-400">
              <StarIcon size={12} className="fill-amber-400" />
              <span className="text-xs text-white/70">{gig.rating}</span>
              <span className="text-xs text-white/40">({gig.reviewCount})</span>
            </div>
          </div>

          <p className="text-sm font-semibold text-white leading-snug line-clamp-2 text-right">
            {gig.title}
          </p>

          <div className="flex items-center gap-2">
            <img
              src={gig.avatar}
              alt={gig.sellerName}
              className="w-6 h-6 rounded-full border border-white/20"
              onError={(e) => { e.currentTarget.src = 'https://placehold.co/150x150/1a2035/15e1ff?text=U'; }}
            />
            <span className="text-xs text-white/50 truncate">{gig.sellerName}</span>
            <span className="ms-auto flex items-center gap-1 text-xs text-white/40">
              <ClockIcon size={11} />
              {gig.deliveryDays} أيام
            </span>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-3">
            <div className="flex items-center gap-1 text-white/40 text-xs">
              <EyeIcon size={12} />
              <span>{gig.watching}</span>
            </div>
            <div className="text-right">
              <span className="text-xs text-white/40 block">يبدأ من</span>
              <span className="text-base font-bold text-cyan-300 leading-tight">
                {gig.price.toLocaleString('ar-YE')} ر.ي
              </span>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

const FeaturedGigs = ({ gigs: gigsProp }) => {
  const [gigs, setGigs] = useState([]);
  const [loading, setLoading] = useState(true);
  const scrollRef = useRef(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setGigs(gigsProp && gigsProp.length > 0 ? gigsProp : generateGigs());
      setLoading(false);
    }, 1200);
    return () => clearTimeout(timer);
  }, [gigsProp]);

  const updateScrollButtons = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', updateScrollButtons);
    updateScrollButtons();
    return () => el.removeEventListener('scroll', updateScrollButtons);
  }, [loading]);

  const scrollBy = (direction) => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = direction === 'left' ? -320 : 320;
    el.scrollBy({ left: amount, behavior: 'smooth' });
  };

  return (
    <section dir="rtl" className="relative py-14 px-4 md:px-8 overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-0 start-1/4 w-96 h-96 rounded-full bg-cyan-500/5 blur-3xl" />
        <div className="absolute bottom-0 end-1/4 w-96 h-96 rounded-full bg-purple-500/5 blur-3xl" />
      </div>

      <div className="relative max-w-[1800px] mx-auto">
        <div className="flex items-end justify-between mb-8 gap-4">
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <p className="text-xs text-cyan-400 font-medium tracking-widest uppercase mb-2">الخدمات المميزة</p>
            <h2 className="text-2xl md:text-3xl font-bold text-white leading-tight">
              أفضل الخدمات
              <span className="block text-transparent bg-clip-text bg-gradient-to-l from-cyan-400 to-purple-400">
                المتاحة الآن
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: 'easeOut' }}
            className="flex items-center gap-2"
          >
            <button
              onClick={() => scrollBy('right')}
              disabled={!canScrollRight}
              aria-label="التمرير لليمين"
              className="w-10 h-10 rounded-[12px] border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <ChevronRightIcon size={18} />
            </button>
            <button
              onClick={() => scrollBy('left')}
              disabled={!canScrollLeft}
              aria-label="التمرير لليسار"
              className="w-10 h-10 rounded-[12px] border border-white/10 bg-white/5 backdrop-blur-sm flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-400/40 hover:bg-cyan-400/10 transition-all duration-200 disabled:opacity-20 disabled:cursor-not-allowed"
            >
              <ChevronLeftIcon size={18} />
            </button>
          </motion.div>
        </div>

        <div
          ref={scrollRef}
          className="flex gap-4 overflow-x-auto scroll-smooth snap-x snap-mandatory pb-4 scrollbar-hide"
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          role="list"
          aria-label="الخدمات المميزة"
        >
          <AnimatePresence>
            {loading
              ? Array.from({ length: 5 }).map((_, i) => (
                  <div key={`sk-${i}`} className="snap-start flex-shrink-0">
                    <SkeletonCard />
                  </div>
                ))
              : gigs.map((gig, index) => (
                  <div key={gig.id} className="snap-start" role="listitem">
                    <GigCard gig={gig} index={index} />
                  </div>
                ))}
          </AnimatePresence>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6, ease: 'easeOut' }}
          className="flex justify-center mt-8"
        >
          <button
            className="group flex items-center gap-2 px-8 py-3 rounded-[20px] border border-cyan-400/30 bg-cyan-400/5 text-cyan-300 text-sm font-medium hover:bg-cyan-400/15 hover:border-cyan-400/60 transition-all duration-300"
            aria-label="استعراض جميع الخدمات"
          >
            استعراض جميع الخدمات
            <ChevronLeftIcon size={16} className="group-hover:-translate-x-1 transition-transform duration-200" />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FeaturedGigs;
