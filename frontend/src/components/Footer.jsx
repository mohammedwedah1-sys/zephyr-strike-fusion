import { motion } from 'framer-motion';
import * as Icons from 'lucide-react';

const defaultFooterLinks = [
  { label: 'About', href: '/about' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Support', href: '/support' },
];

export default function Footer({ footerLinks = defaultFooterLinks }) {
  return (
    <footer
      dir="rtl"
      className="w-full sticky bottom-0 z-50"
    >
      <div
        className="relative w-full"
        style={undefined}
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-90" />
        <div className="absolute inset-x-0 top-0 h-px blur-sm bg-gradient-to-r from-transparent via-cyan-300 to-transparent opacity-70" />

        <div
          className="backdrop-blur-2xl bg-[#111520]/70 border-t border-cyan-500/10 shadow-[0_-8px_48px_0_rgba(21,225,255,0.08)]"
        >
          <div className="max-w-screen-xl mx-auto px-8 py-5 flex flex-row items-center justify-between gap-6">

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut' }}
              className="flex flex-col items-start gap-1"
            >
              <span
                className="text-4xl font-bold tracking-tight leading-none select-none"
                style={undefined}
              >
                <span className="text-[#15e1ff] drop-shadow-[0_0_16px_rgba(21,225,255,0.7)] font-extrabold" style={{fontFamily: 'Tajawal, Cairo, sans-serif'}}>
                  خِدمتي
                </span>
                <span className="text-white/80 font-bold ml-1 mr-0" style={{fontFamily: 'Tajawal, Cairo, sans-serif'}}>
                  /
                </span>
              </span>
              <span
                className="text-sm text-white/40 font-medium tracking-wide mt-0.5"
                style={{fontFamily: 'Cairo, Tajawal, sans-serif'}}
              >
                سوق الخدمات الرقمية
              </span>
            </motion.div>

            <motion.nav
              initial={{ opacity: 0, x: -24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
              className="flex flex-row items-center gap-8"
              aria-label="Footer navigation"
            >
              {footerLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, ease: 'easeOut', delay: 0.15 + i * 0.07 }}
                  className="relative group text-sm font-semibold text-white/50 hover:text-[#15e1ff] transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60 rounded-sm"
                  style={{fontFamily: 'Cairo, Tajawal, sans-serif'}}
                  aria-label={link.label}
                >
                  <span className="relative z-10">{link.label}</span>
                  <span className="absolute inset-x-0 -bottom-0.5 h-px scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-right bg-gradient-to-l from-[#15e1ff] to-[#7a35ff] rounded-full" />
                  <span className="absolute inset-0 opacity-0 group-hover:opacity-100 blur-md bg-[#15e1ff]/10 rounded-md transition-opacity duration-300 -z-10" />
                </motion.a>
              ))}

              <div className="w-px h-4 bg-white/10 mx-1 rounded-full" />

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-row items-center gap-2"
              >
                <a
                  href="https://twitter.com"
                  aria-label="Twitter"
                  className="p-2 rounded-full text-white/30 hover:text-[#15e1ff] hover:bg-cyan-500/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                >
                  <Icons.Twitter size={15} strokeWidth={1.8} />
                </a>
                <a
                  href="https://instagram.com"
                  aria-label="Instagram"
                  className="p-2 rounded-full text-white/30 hover:text-[#7a35ff] hover:bg-violet-500/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400/60"
                >
                  <Icons.Instagram size={15} strokeWidth={1.8} />
                </a>
                <a
                  href="https://linkedin.com"
                  aria-label="LinkedIn"
                  className="p-2 rounded-full text-white/30 hover:text-[#15e1ff] hover:bg-cyan-500/10 transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/60"
                >
                  <Icons.Linkedin size={15} strokeWidth={1.8} />
                </a>
              </motion.div>
            </motion.nav>
          </div>

          <div className="max-w-screen-xl mx-auto px-8 pb-3 flex flex-row items-center justify-between gap-2">
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="text-xs text-white/20"
              style={{fontFamily: 'Cairo, Tajawal, sans-serif'}}
            >
              © {new Date().getFullYear()} خِدمتي. جميع الحقوق محفوظة.
            </motion.p>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex flex-row items-center gap-1 text-xs text-white/20"
              style={{fontFamily: 'Cairo, Tajawal, sans-serif'}}
            >
              <Icons.Shield size={11} strokeWidth={1.5} className="text-cyan-500/40" />
              <span>سياسة الخصوصية</span>
              <span className="mx-1 text-white/10">·</span>
              <span>شروط الاستخدام</span>
            </motion.div>
          </div>
        </div>
      </div>
    </footer>
  );
}