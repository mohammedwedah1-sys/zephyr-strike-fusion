import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const NAV_LINKS = [
  { label: 'الرئيسية', labelEn: 'Home', route: '/' },
  { label: 'الخدمات', labelEn: 'Services', route: '/services' },
  { label: 'كيف يعمل', labelEn: 'How It Works', route: '/how-it-works' },
];

const LOCALES = [
  { code: 'ar', label: 'العربية', flag: 'AR' },
  { code: 'en', label: 'English', flag: 'EN' },
];

function Header({ onLoginClick, onRegisterClick, currentLocale = 'ar', onLocaleChange }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [localeOpen, setLocaleOpen] = useState(false);

  const isRTL = currentLocale === 'ar';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.currentTarget) return;
      setLocaleOpen(false);
    };
    if (localeOpen) {
      document.addEventListener('click', handleClickOutside);
    }
    return () => document.removeEventListener('click', handleClickOutside);
  }, [localeOpen]);

  const handleLocaleSelect = (code) => {
    onLocaleChange?.(code);
    setLocaleOpen(false);
  };

  const activeLocale = LOCALES.find((l) => l.code === currentLocale) || LOCALES[0];

  const GlobeIcon = Icons?.Globe || Icons?.HelpCircle;
  const MenuIcon = Icons?.Menu || Icons?.HelpCircle;
  const XIcon = Icons?.X || Icons?.HelpCircle;
  const ChevronDownIcon = Icons?.ChevronDown || Icons?.HelpCircle;
  const UserIcon = Icons?.User || Icons?.HelpCircle;
  const LogInIcon = Icons?.LogIn || Icons?.HelpCircle;

  return (
    <header
      dir={isRTL ? 'rtl' : 'ltr'}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-black/80 backdrop-blur-2xl shadow-[0_1px_0_0_rgba(21,225,255,0.25),0_8px_32px_0_rgba(21,225,255,0.08)]'
          : 'bg-black/70 backdrop-blur-xl'
      }`}
      style={{}}
    >
      <div
        className="absolute inset-x-0 bottom-0 h-px"
        style={{ background: 'linear-gradient(90deg, transparent, #15e1ff 30%, #7a35ff 70%, transparent)' }}
      />

      <div className="max-w-[1800px] mx-auto px-8 md:px-10 lg:px-12">
        <div className="flex items-center justify-between h-[72px] gap-6">

          <motion.a
            href="/"
            initial={{ opacity: 0, x: isRTL ? 24 : -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="flex items-center gap-2 shrink-0 group"
            aria-label="khidmati home"
          >
            <span
              className="font-bold text-2xl tracking-tight select-none"
              style={{
                fontFamily: "'Tajawal', 'Cairo', sans-serif",
                background: 'linear-gradient(135deg, #15e1ff 0%, #ffffff 55%, #7a35ff 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                filter: 'drop-shadow(0 0 12px rgba(21,225,255,0.55))',
              }}
            >
              خدمتي
            </span>
            <span
              className="text-[10px] font-medium tracking-widest text-cyan-400/70 uppercase hidden sm:block mt-1"
              style={{ fontFamily: "'Tajawal', sans-serif", letterSpacing: '0.2em' }}
            >
              khidmati/
            </span>
          </motion.a>

          <nav className="hidden lg:flex items-center gap-1" aria-label="main navigation">
            {NAV_LINKS.map((link, i) => (
              <motion.a
                key={link.route}
                href={link.route}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.08, ease: 'easeOut' }}
                className="relative px-4 py-2 text-sm font-medium text-white/70 hover:text-white rounded-xl transition-all duration-300 group"
                style={{ fontFamily: "'Tajawal', 'Cairo', sans-serif" }}
              >
                <span className="relative z-10">
                  {isRTL ? link.label : link.labelEn}
                </span>
                <span className="absolute inset-0 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/5 border border-white/10" />
                <span className="absolute bottom-0 inset-x-3 h-px bg-gradient-to-r from-transparent via-cyan-400/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              </motion.a>
            ))}
          </nav>

          <motion.div
            initial={{ opacity: 0, x: isRTL ? -24 : 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.15 }}
            className="flex items-center gap-3"
          >
            <div className="relative hidden sm:block">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  setLocaleOpen((prev) => !prev);
                }}
                aria-label="change language"
                aria-expanded={localeOpen}
                className="flex items-center gap-2 px-3 py-2 rounded-xl border border-cyan-400/25 bg-cyan-400/5 hover:bg-cyan-400/12 hover:border-cyan-400/50 text-cyan-300 hover:text-cyan-200 text-sm font-medium transition-all duration-300"
                style={{ fontFamily: "'Tajawal', sans-serif" }}
              >
                <GlobeIcon size={15} />
                <span>{activeLocale.flag}</span>
                <ChevronDownIcon
                  size={13}
                  className={`transition-transform duration-300 ${localeOpen ? 'rotate-180' : ''}`}
                />
              </button>

              <AnimatePresence>
                {localeOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -8, scale: 0.95 }}
                    transition={{ duration: 0.2, ease: 'easeOut' }}
                    className="absolute top-full mt-2 min-w-[140px] rounded-2xl border border-white/10 bg-[#111520]/95 backdrop-blur-xl shadow-[0_8px_32px_rgba(21,225,255,0.12)] overflow-hidden z-50"
                    style={{ [isRTL ? 'right' : 'left']: 0 }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    {LOCALES.map((locale) => (
                      <button
                        key={locale.code}
                        onClick={() => handleLocaleSelect(locale.code)}
                        className={`w-full flex items-center gap-3 px-4 py-3 text-sm transition-all duration-200 ${
                          locale.code === currentLocale
                            ? 'text-cyan-300 bg-cyan-400/10'
                            : 'text-white/60 hover:text-white hover:bg-white/5'
                        }`}
                        style={{ fontFamily: "'Tajawal', sans-serif" }}
                      >
                        <span className="text-xs font-bold opacity-60">{locale.flag}</span>
                        <span>{locale.label}</span>
                        {locale.code === currentLocale && (
                          <span className="mr-auto ml-0 w-1.5 h-1.5 rounded-full bg-cyan-400" />
                        )}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              onClick={onLoginClick}
              aria-label="login"
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium text-white/75 hover:text-white border border-white/10 hover:border-white/25 bg-white/5 hover:bg-white/10 transition-all duration-300"
              style={{ fontFamily: "'Tajawal', sans-serif" }}
            >
              <LogInIcon size={15} />
              <span>{isRTL ? 'دخول' : 'Login'}</span>
            </button>

            <button
              onClick={onRegisterClick}
              aria-label="register"
              className="flex items-center gap-2 px-5 py-2 rounded-full text-sm font-semibold text-[#111520] transition-all duration-300 hover:scale-105 active:scale-95 hover:shadow-[0_0_20px_rgba(21,225,255,0.5)]"
              style={{
                fontFamily: "'Tajawal', sans-serif",
                background: 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
              }}
            >
              <UserIcon size={15} />
              <span>{isRTL ? 'سجّل الآن' : 'Register'}</span>
            </button>

            <button
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'close menu' : 'open menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden flex items-center justify-center w-10 h-10 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white/70 hover:text-white transition-all duration-200"
            >
              <AnimatePresence mode="wait" initial={false}>
                {mobileOpen ? (
                  <motion.span
                    key="close"
                    initial={{ rotate: -90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: 90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <XIcon size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="menu"
                    initial={{ rotate: 90, opacity: 0 }}
                    animate={{ rotate: 0, opacity: 1 }}
                    exit={{ rotate: -90, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                  >
                    <MenuIcon size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </button>
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-white/5 bg-[#111520]/95 backdrop-blur-2xl"
            dir={isRTL ? 'rtl' : 'ltr'}
          >
            <div className="px-8 py-5 flex flex-col gap-2">
              {NAV_LINKS.map((link, i) => (
                <motion.a
                  key={link.route}
                  href={link.route}
                  initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06, duration: 0.25, ease: 'easeOut' }}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-white/70 hover:text-white hover:bg-white/5 border border-transparent hover:border-white/8 text-sm font-medium transition-all duration-200"
                  style={{ fontFamily: "'Tajawal', 'Cairo', sans-serif" }}
                >
                  {isRTL ? link.label : link.labelEn}
                </motion.a>
              ))}

              <div className="border-t border-white/8 mt-2 pt-4 flex flex-col gap-3">
                <div className="flex gap-2">
                  {LOCALES.map((locale) => (
                    <button
                      key={locale.code}
                      onClick={() => handleLocaleSelect(locale.code)}
                      className={`flex-1 py-2 rounded-xl text-xs font-semibold border transition-all duration-200 ${
                        locale.code === currentLocale
                          ? 'border-cyan-400/40 bg-cyan-400/10 text-cyan-300'
                          : 'border-white/10 bg-white/5 text-white/50 hover:text-white hover:bg-white/8'
                      }`}
                      style={{ fontFamily: "'Tajawal', sans-serif" }}
                    >
                      {locale.label}
                    </button>
                  ))}
                </div>
                <button
                  onClick={() => { onLoginClick?.(); setMobileOpen(false); }}
                  className="w-full py-3 rounded-xl text-sm font-medium text-white/75 border border-white/10 bg-white/5 hover:bg-white/10 transition-all duration-200"
                  style={{ fontFamily: "'Tajawal', sans-serif" }}
                >
                  {isRTL ? 'دخول' : 'Login'}
                </button>
                <button
                  onClick={() => { onRegisterClick?.(); setMobileOpen(false); }}
                  className="w-full py-3 rounded-full text-sm font-semibold text-[#111520] transition-all duration-200"
                  style={{
                    fontFamily: "'Tajawal', sans-serif",
                    background: 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)',
                  }}
                >
                  {isRTL ? 'سجّل الآن' : 'Register'}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

export default Header;
