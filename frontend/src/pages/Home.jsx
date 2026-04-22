import { useState, useEffect, useCallback, useRef, Suspense, lazy } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';
import { faker } from '@faker-js/faker';
import Header from '../components/Header';
import HeroSearch from '../components/HeroSearch';
import StatisticCounters from '../components/StatisticCounters';
import FeaturedCategories from '../components/FeaturedCategories';
import FeaturedGigs from '../components/FeaturedGigs';
import SocialProofAlert from '../components/SocialProofAlert';
import Footer from '../components/Footer';

const TestimonialsSection = lazy(() => import('../components/TestimonialsSection'));

const fake = {
  testimonialName: () => faker?.name?.fullName?.() ?? 'مستخدم كريم',
  testimonialRole: () =>
    faker?.helpers?.arrayElement?.([
      'مصمم جرافيك مستقل',
      'مطور واجهات أمامية',
      'صاحب مشروع تجاري',
      'مسوّق رقمي',
      'كاتب محتوى إبداعي',
      'مترجم محترف',
    ]) ?? 'مستقل محترف',
  testimonialBody: () =>
    faker?.helpers?.arrayElement?.([
      'منصة خدمتي غيّرت طريقة عملي تمامًا. أجد أفضل المستقلين بسهولة فائقة وبأسعار منافسة جداً.',
      'تعاملت مع أكثر من عشرة مستقلين عبر المنصة وكانت تجربتي رائعة في كل مرة. أنصح بها بشدة.',
      'البحث عن خدمة تصميم لم يكن أسهل من هذا. النتائج دقيقة والتواصل سلس ومريح.',
      'سوق احترافي بامتياز. الجودة عالية والدعم ممتاز. سأستمر في استخدامه بلا تردد.',
      'وجدت مطور موقعي المثالي خلال ساعات. المنصة توفر الوقت والجهد والمال.',
      'خدمات الترجمة المتاحة على المنصة تفوق توقعاتي بكثير. مستوى احترافي عالٍ جداً.',
      'تجربة التسوق عبر خدمتي ممتعة جداً. الواجهة سهلة والخدمات متنوعة ومميزة.',
    ]) ?? 'تجربة رائعة مع منصة خدمتي. أنصح بها لكل من يبحث عن جودة واحترافية.',
  testimonialRating: () => faker?.number?.int?.({ min: 4, max: 5 }) ?? 5,
  searchSuggestion: () =>
    faker?.helpers?.arrayElement?.([
      'تصميم شعار احترافي',
      'تطوير موقع ووردبريس',
      'إدارة حسابات سوشيال ميديا',
      'كتابة مقالات SEO',
      'ترجمة وثائق قانونية',
      'مونتاج فيديو إعلاني',
      'تصميم هوية بصرية كاملة',
      'تطوير تطبيق موبايل',
      'تسجيل صوتي احترافي',
      'تحسين محركات البحث',
    ]) ?? 'تصميم شعار',
  liveUserCount: () => faker?.number?.int?.({ min: 98, max: 340 }) ?? 132,
};

const generateTestimonials = () =>
  Array.from({ length: 6 }, (_, i) => ({
    id: faker?.string?.uuid?.() ?? `t-${i}`,
    name: fake.testimonialName(),
    role: fake.testimonialRole(),
    body: fake.testimonialBody(),
    rating: fake.testimonialRating(),
    avatar: null,
  }));

const generateSuggestions = () =>
  Array.from({ length: 8 }, () => fake.searchSuggestion());

const FOOTER_LINKS = [
  { label: 'من نحن', href: '/about' },
  { label: 'الأسئلة الشائعة', href: '/faq' },
  { label: 'الدعم', href: '/support' },
];

const PLATFORM_STATS = {
  gigs: 18400,
  sellers: 5200,
  buyers: 33000,
  orders: 98000,
};

const SectionDivider = () => (
  <div className="relative w-full max-w-screen-xl mx-auto px-8">
    <div
      className="w-full h-px"
      style={{
        background:
          'linear-gradient(90deg, transparent 0%, rgba(21,225,255,0.18) 30%, rgba(122,53,255,0.18) 70%, transparent 100%)',
      }}
    />
  </div>
);

const SectionSkeleton = () => (
  <div className="w-full max-w-screen-xl mx-auto px-8 py-16">
    <div className="flex flex-col items-center gap-6">
      <div className="h-5 w-32 rounded-full bg-white/10 animate-pulse" />
      <div className="h-10 w-80 rounded-2xl bg-white/10 animate-pulse" />
      <div className="h-4 w-64 rounded-full bg-white/8 animate-pulse" />
      <div className="grid grid-cols-3 gap-5 w-full mt-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <div key={i} className="h-44 rounded-[20px] bg-white/5 animate-pulse" />
        ))}
      </div>
    </div>
  </div>
);

function ScrollToTopButton() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => setVisible(window.scrollY > 600);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleClick = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const ArrowUpIcon = Icons?.ArrowUp || Icons?.HelpCircle;

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          key="scroll-top"
          initial={{ opacity: 0, scale: 0.7, y: 16 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.7, y: 16 }}
          transition={{ duration: 0.35, ease: 'easeOut' }}
          onClick={handleClick}
          aria-label="العودة إلى الأعلى"
          className="fixed bottom-24 right-6 z-50 w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95"
          style={{
            background: 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
            boxShadow: '0 0 20px rgba(21,225,255,0.4), 0 4px 16px rgba(0,0,0,0.4)',
          }}
        >
          <ArrowUpIcon size={18} className="text-[#111520]" strokeWidth={2.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

function VoiceSearchHandler({ onTranscript }) {
  const recognitionRef = useRef(null);

  const startListening = useCallback(() => {
    const SpeechRecognition =
      window.SpeechRecognition || window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
      return;
    }

    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onresult = (event) => {
      const transcript = event.results?.[0]?.[0]?.transcript ?? '';
      if (transcript && onTranscript) {
        onTranscript(transcript);
      }
    };

    recognition.onerror = () => {};
    recognition.start();
    recognitionRef.current = recognition;
  }, [onTranscript]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, []);

  return { startListening };
}

function HomeInner() {
  const [locale, setLocale] = useState('ar');
  const [searchValue, setSearchValue] = useState('');
  const [suggestions] = useState(() => generateSuggestions());
  const [testimonials] = useState(() => generateTestimonials());
  const [liveUserCount] = useState(() => fake.liveUserCount());
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [registerModalOpen, setRegisterModalOpen] = useState(false);

  const handleSearch = useCallback((val) => {
    setSearchValue(val);
  }, []);

  const handleVoiceTranscript = useCallback((transcript) => {
    setSearchValue(transcript);
  }, []);

  const { startListening } = VoiceSearchHandler({
    onTranscript: handleVoiceTranscript,
  });

  const filteredSuggestions = searchValue.length > 0
    ? suggestions.filter((s) =>
        s.toLowerCase().includes(searchValue.toLowerCase()) ||
        s.includes(searchValue)
      )
    : suggestions;

  return (
    <div
      dir="rtl"
      className="min-h-screen bg-[#111520] overflow-x-hidden"
      style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
    >
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute top-0 left-0 right-0 h-[60vh]"
          style={{
            background:
              'radial-gradient(ellipse 80% 60% at 50% -10%, rgba(122,53,255,0.18) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 right-0 h-[40vh]"
          style={{
            background:
              'radial-gradient(ellipse 70% 50% at 50% 110%, rgba(21,225,255,0.08) 0%, transparent 70%)',
          }}
        />
        <svg
          className="absolute inset-0 w-full h-full"
          xmlns="http://www.w3.org/2000/svg"
          style={{ opacity: 0.025 }}
        >
          <defs>
            <pattern
              id="home-grid"
              width="64"
              height="64"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 64 0 L 0 0 0 64"
                fill="none"
                stroke="#15e1ff"
                strokeWidth="0.6"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#home-grid)" />
        </svg>
      </div>

      <Header
        onLoginClick={() => setLoginModalOpen(true)}
        onRegisterClick={() => setRegisterModalOpen(true)}
        currentLocale={locale}
        onLocaleChange={setLocale}
      />

      <main className="relative z-10">
        <div className="pt-[72px]">
          <HeroSearch
            onSearch={handleSearch}
            onVoiceInput={startListening}
            suggestions={filteredSuggestions}
            value={searchValue}
          />

          <div className="py-6 bg-[#111520]">
            <StatisticCounters stats={PLATFORM_STATS} />
          </div>

          <SectionDivider />

          <div className="bg-[#111520]">
            <FeaturedCategories />
          </div>

          <SectionDivider />

          <div
            className="bg-[#111520]"
            style={{
              background:
                'linear-gradient(180deg, #111520 0%, #0e1320 50%, #111520 100%)',
            }}
          >
            <FeaturedGigs />
          </div>

          <SectionDivider />

          <Suspense fallback={<SectionSkeleton />}>
            <div className="bg-[#111520]">
              <TestimonialsSection testimonials={testimonials} />
            </div>
          </Suspense>

          <div className="pb-28" />
        </div>
      </main>

      <SocialProofAlert user_count={liveUserCount} />
      <ScrollToTopButton />

      <Footer footerLinks={FOOTER_LINKS} />

      <AnimatePresence>
        {(loginModalOpen || registerModalOpen) && (
          <motion.div
            key="modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center px-4"
            style={{ background: 'rgba(10,12,20,0.85)', backdropFilter: 'blur(12px)' }}
            onClick={() => {
              setLoginModalOpen(false);
              setRegisterModalOpen(false);
            }}
          >
            <motion.div
              key="modal-content"
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 24 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-[24px] p-8 flex flex-col items-center gap-6"
              style={{
                background: 'linear-gradient(135deg, rgba(21,225,255,0.07) 0%, rgba(17,21,32,0.97) 60%, rgba(122,53,255,0.09) 100%)',
                border: '1px solid rgba(21,225,255,0.22)',
                boxShadow: '0 0 60px rgba(21,225,255,0.15), 0 24px 64px rgba(0,0,0,0.7)',
              }}
            >
              <div
                className="absolute inset-x-0 top-0 h-px rounded-t-[24px]"
                style={{
                  background: 'linear-gradient(90deg, transparent, #15e1ff 40%, #7a35ff 60%, transparent)',
                }}
              />

              <div className="flex flex-col items-center gap-2">
                <span
                  className="text-3xl font-extrabold"
                  style={{
                    fontFamily: 'Tajawal, Cairo, sans-serif',
                    background: 'linear-gradient(135deg, #15e1ff 0%, #ffffff 55%, #7a35ff 100%)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                    backgroundClip: 'text',
                    filter: 'drop-shadow(0 0 12px rgba(21,225,255,0.55))',
                  }}
                >
                  خِدمتي
                </span>
                <h2
                  className="text-xl font-bold text-white"
                  style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
                >
                  {loginModalOpen ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
                </h2>
                <p
                  className="text-white/45 text-sm text-center"
                  style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
                >
                  {loginModalOpen
                    ? 'أدخل بياناتك للوصول إلى حسابك'
                    : 'انضم إلى سوق الخدمات الرقمية الأول'}
                </p>
              </div>

              <AuthForm
                mode={loginModalOpen ? 'login' : 'register'}
                onSuccess={() => {
                  setLoginModalOpen(false);
                  setRegisterModalOpen(false);
                }}
              />

              <button
                onClick={() => {
                  setLoginModalOpen(false);
                  setRegisterModalOpen(false);
                }}
                className="absolute top-4 left-4 w-8 h-8 rounded-full flex items-center justify-center text-white/40 hover:text-white hover:bg-white/10 transition-all duration-200"
                aria-label="إغلاق"
              >
                <Icons.X size={16} />
              </button>

              {loginModalOpen && (
                <p
                  className="text-sm text-white/40"
                  style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
                >
                  ليس لديك حساب؟{' '}
                  <button
                    className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200"
                    onClick={() => {
                      setLoginModalOpen(false);
                      setRegisterModalOpen(true);
                    }}
                  >
                    سجّل الآن
                  </button>
                </p>
              )}

              {registerModalOpen && (
                <p
                  className="text-sm text-white/40"
                  style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
                >
                  لديك حساب بالفعل؟{' '}
                  <button
                    className="text-cyan-400 hover:text-cyan-300 font-semibold transition-colors duration-200"
                    onClick={() => {
                      setRegisterModalOpen(false);
                      setLoginModalOpen(true);
                    }}
                  >
                    سجّل الدخول
                  </button>
                </p>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function AuthForm({ mode, onSuccess }) {
  const [formState, setFormState] = useState({ email: '', password: '', name: '' });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const validate = () => {
    const newErrors = {};
    if (mode === 'register' && !formState.name.trim()) {
      newErrors.name = 'الاسم مطلوب';
    }
    if (!formState.email.trim()) {
      newErrors.email = 'البريد الإلكتروني مطلوب';
    } else if (!/^[^@]+@[^@]+\.[^@]+$/.test(formState.email)) {
      newErrors.email = 'البريد الإلكتروني غير صحيح';
    }
    if (!formState.password.trim()) {
      newErrors.password = 'كلمة المرور مطلوبة';
    } else if (formState.password.length < 6) {
      newErrors.password = 'كلمة المرور يجب أن تكون 6 أحرف على الأقل';
    }
    return newErrors;
  };

  const handleChange = (field) => (e) => {
    const val = e.currentTarget.value;
    setFormState((prev) => ({ ...prev, [field]: val }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSuccess(true);
      setTimeout(() => {
        onSuccess?.();
      }, 1200);
    }, 1600);
  };

  const CheckCircleIcon = Icons?.CheckCircle || Icons.HelpCircle;
  const LoaderIcon = Icons?.Loader || Icons.HelpCircle;

  if (success) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className="flex flex-col items-center gap-3 py-4"
      >
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center"
          style={{
            background: 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
            boxShadow: '0 0 30px rgba(21,225,255,0.45)',
          }}
        >
          <CheckCircleIcon size={32} className="text-[#111520]" strokeWidth={2.5} />
        </div>
        <p
          className="text-white font-semibold text-lg"
          style={{ fontFamily: 'Cairo, Tajawal, sans-serif' }}
        >
          {mode === 'login' ? 'تم الدخول بنجاح!' : 'تم إنشاء الحساب بنجاح!'}
        </p>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="w-full flex flex-col gap-4"
      dir="rtl"
      noValidate
    >
      {mode === 'register' && (
        <div className="flex flex-col gap-1.5">
          <label
            className="text-xs font-semibold text-white/60"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            الاسم الكامل
          </label>
          <input
            type="text"
            value={formState.name}
            onChange={handleChange('name')}
            placeholder="أدخل اسمك الكامل"
            className="w-full px-4 py-3 rounded-[14px] bg-white/5 border text-white text-sm placeholder-white/25 outline-none transition-all duration-300 focus:bg-white/8"
            style={{
              fontFamily: 'Tajawal, Cairo, sans-serif',
              borderColor: errors.name ? 'rgba(255,100,100,0.6)' : 'rgba(255,255,255,0.12)',
              boxShadow: errors.name ? '0 0 12px rgba(255,100,100,0.15)' : undefined,
            }}
            aria-label="الاسم الكامل"
          />
          {errors.name && (
            <span
              className="text-xs text-red-400"
              style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
            >
              {errors.name}
            </span>
          )}
        </div>
      )}

      <div className="flex flex-col gap-1.5">
        <label
          className="text-xs font-semibold text-white/60"
          style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
        >
          البريد الإلكتروني
        </label>
        <input
          type="email"
          value={formState.email}
          onChange={handleChange('email')}
          placeholder="example@email.com"
          dir="ltr"
          className="w-full px-4 py-3 rounded-[14px] bg-white/5 border text-white text-sm placeholder-white/25 outline-none transition-all duration-300 focus:bg-white/8"
          style={{
            fontFamily: 'Tajawal, Cairo, sans-serif',
            borderColor: errors.email ? 'rgba(255,100,100,0.6)' : 'rgba(255,255,255,0.12)',
            boxShadow: errors.email ? '0 0 12px rgba(255,100,100,0.15)' : undefined,
          }}
          aria-label="البريد الإلكتروني"
        />
        {errors.email && (
          <span
            className="text-xs text-red-400"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            {errors.email}
          </span>
        )}
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          className="text-xs font-semibold text-white/60"
          style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
        >
          كلمة المرور
        </label>
        <input
          type="password"
          value={formState.password}
          onChange={handleChange('password')}
          placeholder="••••••••"
          dir="ltr"
          className="w-full px-4 py-3 rounded-[14px] bg-white/5 border text-white text-sm placeholder-white/25 outline-none transition-all duration-300 focus:bg-white/8"
          style={{
            fontFamily: 'Tajawal, Cairo, sans-serif',
            borderColor: errors.password ? 'rgba(255,100,100,0.6)' : 'rgba(255,255,255,0.12)',
            boxShadow: errors.password ? '0 0 12px rgba(255,100,100,0.15)' : undefined,
          }}
          aria-label="كلمة المرور"
        />
        {errors.password && (
          <span
            className="text-xs text-red-400"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            {errors.password}
          </span>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={loading}
        whileHover={loading ? {} : { scale: 1.02 }}
        whileTap={loading ? {} : { scale: 0.97 }}
        className="w-full py-3 rounded-[14px] font-bold text-[#111520] text-base transition-all duration-300 flex items-center justify-center gap-2 mt-1 disabled:opacity-70 disabled:cursor-not-allowed"
        style={{
          fontFamily: 'Cairo, Tajawal, sans-serif',
          background: loading
            ? 'linear-gradient(135deg, rgba(21,225,255,0.6) 0%, rgba(122,53,255,0.6) 100%)'
            : 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
          boxShadow: loading ? 'none' : '0 0 24px rgba(21,225,255,0.3)',
        }}
        aria-label={mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب'}
      >
        {loading ? (
          <>
            <motion.span
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
            >
              <LoaderIcon size={18} strokeWidth={2.5} />
            </motion.span>
            <span>{mode === 'login' ? 'جاري الدخول...' : 'جاري الإنشاء...'}</span>
          </>
        ) : (
          <span>{mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب مجاني'}</span>
        )}
      </motion.button>
    </form>
  );
}

function Home() {
  return <HomeInner />;
}

export default Home;
