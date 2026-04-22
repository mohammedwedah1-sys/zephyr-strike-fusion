import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 32, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: 'easeOut' },
  },
};

const DEFAULT_CATEGORIES = [
  { id: 1, titleAr: 'تصميم جرافيك', iconName: 'Palette', count: 1240, accent: '#15e1ff' },
  { id: 2, titleAr: 'تطوير الويب', iconName: 'Code2', count: 980, accent: '#7a35ff' },
  { id: 3, titleAr: 'التسويق الرقمي', iconName: 'TrendingUp', count: 760, accent: '#15e1ff' },
  { id: 4, titleAr: 'كتابة المحتوى', iconName: 'PenTool', count: 540, accent: '#7a35ff' },
  { id: 5, titleAr: 'الترجمة', iconName: 'Languages', count: 430, accent: '#15e1ff' },
  { id: 6, titleAr: 'التصوير والفيديو', iconName: 'Video', count: 390, accent: '#7a35ff' },
  { id: 7, titleAr: 'الصوت والموسيقى', iconName: 'Music', count: 310, accent: '#15e1ff' },
  { id: 8, titleAr: 'الاستشارات', iconName: 'Briefcase', count: 275, accent: '#7a35ff' },
];

function CategoryCard({ category }) {
  const IconComponent = Icons?.[category.iconName] || Icons.HelpCircle;
  const isCyan = category.accent === '#15e1ff';

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ scale: 1.04, y: -6 }}
      whileTap={{ scale: 0.97 }}
      className="group relative cursor-pointer rounded-[20px] overflow-hidden"
      style={{}}
    >
      <div
        className="absolute inset-0 rounded-[20px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"
        aria-hidden="true"
      >
        <div
          className={`absolute inset-0 rounded-[20px] ${
            isCyan
              ? 'shadow-[0_0_32px_4px_rgba(21,225,255,0.25)]'
              : 'shadow-[0_0_32px_4px_rgba(122,53,255,0.25)]'
          }`}
        />
      </div>

      <div
        className={`absolute inset-0 rounded-[20px] border transition-all duration-500 ${
          isCyan
            ? 'border-cyan-400/20 group-hover:border-cyan-400/60'
            : 'border-violet-500/20 group-hover:border-violet-500/60'
        }`}
        aria-hidden="true"
      />

      <div className="relative flex flex-col items-center justify-center gap-5 rounded-[20px] bg-white/5 backdrop-blur-[20px] p-8 h-full min-h-[180px] transition-all duration-500 group-hover:bg-white/10">
        <div
          className={`relative flex items-center justify-center w-16 h-16 rounded-[16px] transition-all duration-500 ${
            isCyan
              ? 'bg-cyan-400/10 group-hover:bg-cyan-400/20'
              : 'bg-violet-500/10 group-hover:bg-violet-500/20'
          }`}
        >
          <div
            className={`absolute inset-0 rounded-[16px] opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-md ${
              isCyan ? 'bg-cyan-400/30' : 'bg-violet-500/30'
            }`}
            aria-hidden="true"
          />
          <IconComponent
            size={28}
            className={`relative z-10 transition-colors duration-300 ${
              isCyan
                ? 'text-cyan-400 group-hover:text-cyan-300'
                : 'text-violet-400 group-hover:text-violet-300'
            }`}
            strokeWidth={1.75}
          />
        </div>

        <div className="flex flex-col items-center gap-1.5 text-center" dir="rtl">
          <h3 className="text-white font-semibold text-base leading-snug tracking-wide" style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}>
            {category.titleAr}
          </h3>
          <span
            className={`text-xs font-medium ${
              isCyan ? 'text-cyan-400/80' : 'text-violet-400/80'
            }`}
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            {category.count.toLocaleString('ar-EG')}+ خدمة
          </span>
        </div>
      </div>
    </motion.div>
  );
}

function FeaturedCategories({ categories }) {
  const items =
    Array.isArray(categories) && categories.length > 0
      ? categories
      : DEFAULT_CATEGORIES;

  return (
    <section
      dir="rtl"
      className="relative w-full py-16 px-8 md:px-12 overflow-hidden"
      aria-label="الفئات المميزة"
    >
      <div
        className="absolute top-[-120px] right-[-80px] w-[420px] h-[420px] rounded-full opacity-[0.07] blur-[80px] pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, #15e1ff 0%, transparent 70%)' }}
      />
      <div
        className="absolute bottom-[-100px] left-[-60px] w-[380px] h-[380px] rounded-full opacity-[0.06] blur-[80px] pointer-events-none"
        aria-hidden="true"
        style={{ background: 'radial-gradient(circle, #7a35ff 0%, transparent 70%)' }}
      />

      <div className="relative z-10 max-w-[1800px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="flex flex-col items-center gap-3 mb-12 text-center"
        >
          <div className="flex items-center gap-2 mb-1">
            <span
              className="inline-block w-8 h-px bg-gradient-to-l from-cyan-400 to-transparent"
              aria-hidden="true"
            />
            <span
              className="text-cyan-400 text-xs font-semibold uppercase tracking-[0.2em]"
              style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
            >
              استكشف الفئات
            </span>
            <span
              className="inline-block w-8 h-px bg-gradient-to-r from-cyan-400 to-transparent"
              aria-hidden="true"
            />
          </div>

          <h2
            className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight"
            style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
          >
            الفئات
            <span className="relative mx-3">
              <span className="relative z-10 text-transparent bg-clip-text" style={{ backgroundImage: 'linear-gradient(90deg, #15e1ff, #7a35ff)' }}>
                المميزة
              </span>
            </span>
          </h2>

          <p
            className="text-white/50 text-base md:text-lg max-w-xl leading-relaxed"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            اكتشف آلاف الخدمات الاحترافية عبر أبرز التخصصات
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5"
        >
          {items.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </motion.div>
      </div>
    </section>
  );
}

export default FeaturedCategories;
