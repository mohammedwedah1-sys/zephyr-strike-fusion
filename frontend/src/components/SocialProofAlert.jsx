import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import * as Icons from 'lucide-react';

function SocialProofAlert({ user_count = 132 }) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const showAlert = () => {
      setVisible(true);
      const hideTimer = setTimeout(() => {
        setVisible(false);
      }, 6000);
      return hideTimer;
    };

    const initialDelay = setTimeout(() => {
      const hideTimer = showAlert();
      const cycleInterval = setInterval(() => {
        const hide = showAlert();
        return hide;
      }, 30000);
      return () => {
        clearTimeout(hideTimer);
        clearInterval(cycleInterval);
      };
    }, 1200);

    return () => clearTimeout(initialDelay);
  }, []);

  const UsersIcon = Icons?.Users || Icons?.HelpCircle;
  const ActivityIcon = Icons?.Activity || Icons?.HelpCircle;

  return (
    <div
      dir="rtl"
      className="fixed bottom-6 left-6 z-50 pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      <AnimatePresence>
        {visible && (
          <motion.div
            key="social-proof"
            initial={{ opacity: 0, y: 32, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={{ duration: 0.45, ease: 'easeOut' }}
            className="pointer-events-auto"
          >
            <div
              className="
                relative flex items-center gap-3
                px-5 py-3
                rounded-[20px]
                bg-white/5
                backdrop-blur-xl
                border border-cyan-400/40
                shadow-[0_0_24px_2px_rgba(21,225,255,0.18),0_8px_40px_0_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.07)]
                overflow-hidden
                min-w-[220px]
                max-w-xs
              "
            >
              <div
                className="
                  absolute inset-0 rounded-[20px]
                  border border-transparent
                  bg-gradient-to-r from-cyan-400/20 via-purple-500/10 to-cyan-400/20
                  pointer-events-none
                "
                style={undefined}
              />

              <motion.div
                animate={{ scale: [1, 1.18, 1], opacity: [0.85, 1, 0.85] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="flex-shrink-0 flex items-center justify-center w-8 h-8 rounded-full bg-cyan-400/10 border border-cyan-400/30"
              >
                <ActivityIcon
                  size={16}
                  className="text-cyan-400"
                  strokeWidth={2}
                />
              </motion.div>

              <div className="flex flex-col gap-0.5 flex-1 min-w-0">
                <div className="flex items-center gap-1.5 flex-row-reverse justify-end">
                  <span
                    className="
                      font-bold text-lg leading-none tracking-tight
                      text-cyan-400
                      drop-shadow-[0_0_8px_rgba(21,225,255,0.7)]
                    "
                    style={undefined}
                  >
                    {user_count.toLocaleString('ar-EG')}
                  </span>
                  <UsersIcon
                    size={13}
                    className="text-cyan-300/70 flex-shrink-0"
                    strokeWidth={2}
                  />
                </div>
                <p
                  className="
                    text-xs text-white/75 leading-snug
                    font-medium
                    whitespace-nowrap overflow-hidden text-ellipsis
                  "
                  style={undefined}
                >
                  مستخدم يتصفحون الخدمات الآن
                </p>
              </div>

              <motion.div
                className="absolute bottom-0 left-0 h-[2px] bg-gradient-to-r from-cyan-400 via-purple-500 to-cyan-400 rounded-full"
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: 6, ease: 'linear' }}
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default SocialProofAlert;
