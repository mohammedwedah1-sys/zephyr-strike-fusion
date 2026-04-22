import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.18,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: 'easeOut' },
  },
};

const dropdownVariants = {
  hidden: { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.22, ease: 'easeOut' },
  },
  exit: {
    opacity: 0,
    y: -6,
    scale: 0.97,
    transition: { duration: 0.15, ease: 'easeIn' },
  },
};

function HeroSearch({ onSearch, onVoiceInput, suggestions = [], value = '' }) {
  const [inputValue, setInputValue] = useState(value);
  const [showDropdown, setShowDropdown] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef(null);
  const wrapperRef = useRef(null);

  useEffect(() => {
    setInputValue(value);
  }, [value]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setShowDropdown(false);
        setIsFocused(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  function handleInputChange(e) {
    const val = e.currentTarget.value;
    setInputValue(val);
    setShowDropdown(val.length > 0 && suggestions.length > 0);
    if (onSearch) onSearch(val);
  }

  function handleFocus() {
    setIsFocused(true);
    if (inputValue.length > 0 && suggestions.length > 0) {
      setShowDropdown(true);
    }
  }

  function handleSuggestionClick(suggestion) {
    setInputValue(suggestion);
    setShowDropdown(false);
    if (onSearch) onSearch(suggestion);
    inputRef.current?.focus();
  }

  function handleVoice() {
    setIsListening(true);
    if (onVoiceInput) onVoiceInput();
    setTimeout(() => setIsListening(false), 2500);
  }

  function handleSubmit(e) {
    e.preventDefault();
    setShowDropdown(false);
    if (onSearch) onSearch(inputValue);
  }

  const SearchIcon = Icons.Search || Icons.HelpCircle;
  const MicIcon = Icons.Mic || Icons.HelpCircle;
  const ArrowLeftIcon = Icons.ArrowLeft || Icons.HelpCircle;
  const SparklesIcon = Icons.Sparkles || Icons.HelpCircle;

  return (
    <section
      dir="rtl"
      className="relative min-h-[78vh] w-full flex flex-col items-center justify-center overflow-hidden bg-[#111520] py-16 px-4"
    >
      <div className="absolute inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-120px] left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[#7a35ff]/20 blur-[120px]" />
        <div className="absolute bottom-[-80px] right-1/3 w-[500px] h-[300px] rounded-full bg-[#15e1ff]/10 blur-[100px]" />
        <div className="absolute top-1/3 left-[8%] w-[280px] h-[280px] rounded-full bg-[#15e1ff]/5 blur-[80px]" />
        <svg className="absolute inset-0 w-full h-full opacity-[0.035]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
              <path d="M 48 0 L 0 0 0 48" fill="none" stroke="#15e1ff" strokeWidth="0.8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 flex flex-col items-center w-full max-w-4xl mx-auto gap-8"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.div variants={itemVariants} className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-[#15e1ff]/20 backdrop-blur-sm">
          <SparklesIcon className="w-4 h-4 text-[#15e1ff]" />
          <span className="text-[#15e1ff] text-sm font-medium" style={{fontFamily: 'Tajawal, Cairo, sans-serif'}}>
            سوق الخدمات الرقمية الأول
          </span>
        </motion.div>

        <motion.h1
          variants={itemVariants}
          className="text-center text-white font-black leading-tight tracking-tight"
          style={{
            fontFamily: 'Tajawal, Cairo, sans-serif',
            fontSize: 'clamp(2.6rem, 7vw, 5.5rem)',
            textShadow: '0 0 60px rgba(21,225,255,0.35), 0 0 120px rgba(122,53,255,0.25)',
          }}
        >
          اكتشف أفضل
          <br />
          <span
            className="text-transparent bg-clip-text"
            style={{ backgroundImage: 'linear-gradient(90deg, #15e1ff 0%, #7a35ff 100%)' }}
          >
            الخدمات المستقلة
          </span>
        </motion.h1>

        <motion.p
          variants={itemVariants}
          className="text-center text-white/60 max-w-xl leading-relaxed"
          style={{ fontFamily: 'Tajawal, Cairo, sans-serif', fontSize: 'clamp(1rem, 2.5vw, 1.375rem)' }}
        >
          ابحث بين آلاف الخدمات المهنية وتواصل مع أفضل المستقلين في العالم العربي
        </motion.p>

        <motion.div variants={itemVariants} className="w-full max-w-2xl" ref={wrapperRef}>
          <div
            className="relative rounded-[20px] p-[2px] transition-all duration-300"
            style={{
              background: isFocused
                ? 'linear-gradient(135deg, #15e1ff 0%, #7a35ff 100%)'
                : 'linear-gradient(135deg, rgba(21,225,255,0.25) 0%, rgba(122,53,255,0.25) 100%)',
              boxShadow: isFocused
                ? '0 0 40px rgba(21,225,255,0.25), 0 0 80px rgba(122,53,255,0.15)'
                : '0 0 20px rgba(21,225,255,0.08)',
            }}
          >
            <form
              onSubmit={handleSubmit}
              className="relative flex items-center bg-[#111520]/90 backdrop-blur-xl rounded-[18px] overflow-hidden"
            >
              <button
                type="submit"
                className="flex items-center justify-center w-14 h-14 shrink-0 transition-colors duration-200 hover:bg-[#15e1ff]/10 rounded-r-[18px] group"
                aria-label="بحث"
              >
                <SearchIcon className="w-5 h-5 text-[#15e1ff] group-hover:scale-110 transition-transform duration-200" />
              </button>

              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onFocus={handleFocus}
                placeholder="ابحث عن خدمة... تصميم، برمجة، تسويق"
                dir="rtl"
                aria-label="حقل البحث عن الخدمات"
                className="flex-1 h-14 bg-transparent text-white placeholder-white/30 text-base outline-none px-2"
                style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
              />

              <button
                type="button"
                onClick={handleVoice}
                aria-label="البحث بالصوت"
                className="relative flex items-center justify-center w-14 h-14 shrink-0 rounded-l-[18px] transition-all duration-200 hover:bg-[#15e1ff]/10 group"
              >
                {isListening && (
                  <motion.span
                    className="absolute inset-0 rounded-l-[18px]"
                    animate={{ opacity: [0.5, 0, 0.5] }}
                    transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
                    style={{ background: 'radial-gradient(circle, rgba(21,225,255,0.35) 0%, transparent 70%)' }}
                  />
                )}
                <MicIcon
                  className="w-5 h-5 transition-all duration-200"
                  style={{ color: isListening ? '#15e1ff' : 'rgba(21,225,255,0.6)' }}
                />
                {isListening && (
                  <motion.span
                    className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#15e1ff]"
                    animate={{ scale: [1, 1.5, 1], opacity: [1, 0.4, 1] }}
                    transition={{ duration: 0.8, repeat: Infinity, ease: 'easeInOut' }}
                  />
                )}
              </button>
            </form>

            <AnimatePresence>
              {showDropdown && suggestions.length > 0 && (
                <motion.div
                  variants={dropdownVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="absolute top-full mt-3 left-0 right-0 z-50 rounded-[20px] overflow-hidden"
                  style={{
                    background: 'rgba(17, 21, 32, 0.92)',
                    backdropFilter: 'blur(24px)',
                    WebkitBackdropFilter: 'blur(24px)',
                    border: '1px solid rgba(21,225,255,0.15)',
                    boxShadow: '0 16px 48px rgba(0,0,0,0.5), 0 0 30px rgba(21,225,255,0.08)',
                  }}
                >
                  <ul className="py-2" role="listbox" aria-label="اقتراحات البحث">
                    {suggestions.map((suggestion, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: 8 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.04, duration: 0.2, ease: 'easeOut' }}
                        role="option"
                        aria-selected="false"
                      >
                        <button
                          type="button"
                          onClick={() => handleSuggestionClick(suggestion)}
                          className="w-full flex items-center gap-3 px-5 py-3.5 text-right transition-all duration-150 group hover:bg-[#15e1ff]/8"
                        >
                          <ArrowLeftIcon className="w-3.5 h-3.5 text-[#15e1ff]/50 shrink-0 group-hover:text-[#15e1ff] transition-colors duration-150" />
                          <span
                            className="text-white/70 group-hover:text-white transition-colors duration-150 text-sm"
                            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
                          >
                            {suggestion}
                          </span>
                        </button>
                        {index < suggestions.length - 1 && (
                          <div className="mx-5 h-px bg-white/5" />
                        )}
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-3 mt-2"
        >
          <span
            className="text-white/30 text-sm"
            style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
          >
            الأكثر بحثاً:
          </span>
          {['تصميم شعار', 'تطوير مواقع', 'تسويق رقمي', 'كتابة محتوى', 'ترجمة'].map((tag) => (
            <button
              key={tag}
              type="button"
              onClick={() => {
                setInputValue(tag);
                if (onSearch) onSearch(tag);
              }}
              className="px-4 py-1.5 rounded-full text-sm text-white/50 border border-white/10 hover:border-[#15e1ff]/40 hover:text-[#15e1ff] hover:bg-[#15e1ff]/5 transition-all duration-200"
              style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
            >
              {tag}
            </button>
          ))}
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap items-center justify-center gap-8 mt-4 pt-8 border-t border-white/5 w-full"
        >
          {[
            { value: '+٥٠٠٠', label: 'مستقل محترف' },
            { value: '+٢٠٠٠', label: 'خدمة متاحة' },
            { value: '٩٨٪', label: 'رضا العملاء' },
          ].map((stat) => (
            <div key={stat.label} className="flex flex-col items-center gap-1">
              <span
                className="text-2xl font-bold text-transparent bg-clip-text"
                style={{
                  backgroundImage: 'linear-gradient(90deg, #15e1ff 0%, #7a35ff 100%)',
                  fontFamily: 'Tajawal, Cairo, sans-serif',
                }}
              >
                {stat.value}
              </span>
              <span
                className="text-white/40 text-xs"
                style={{ fontFamily: 'Tajawal, Cairo, sans-serif' }}
              >
                {stat.label}
              </span>
            </div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  );
}

export default HeroSearch;
