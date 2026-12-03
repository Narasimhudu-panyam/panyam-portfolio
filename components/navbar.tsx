'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll } from 'framer-motion';
import { Compass, Download, Menu, X, Sparkles } from 'lucide-react';
import { navItems } from '@/constants/data';

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('home');
  const [hovered, setHovered] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  // Track scroll position to update navbar elevation and compaction
  useEffect(() => {
    return scrollY.on('change', (latest) => {
      setScrolled(latest > 25);
    });
  }, [scrollY]);

  // Track active section via IntersectionObserver
  useEffect(() => {
    const ids = ['home', ...navItems.map((i) => i.toLowerCase())];
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: '-20% 0px -60% 0px' }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Smooth scroll handler
  const handleNavClick = (id: string) => {
    setOpen(false);
    setActive(id);
    const target = document.getElementById(id);
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 80;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  return (
    <motion.header
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-x-0 top-2.5 z-50 mx-auto w-[calc(100%-1.25rem)] max-w-7xl sm:top-4 sm:w-[calc(100%-2rem)]"
    >
      <nav
        aria-label="Main navigation"
        className={`relative flex items-center justify-between overflow-hidden rounded-2xl border transition-all duration-300 ${
          scrolled
            ? 'min-h-[3.25rem] border-white/80 bg-white/90 shadow-[0_16px_40px_-10px_rgba(22,141,171,0.2)] backdrop-blur-xl'
            : 'min-h-[3.75rem] border-white/60 bg-white/85 shadow-[0_12px_32px_-8px_rgba(24,50,74,0.12)] backdrop-blur-lg'
        } px-3.5 sm:px-5`}
      >
        {/* Animated Brand Logo with Compass */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('home');
          }}
          className="group flex min-w-0 items-center gap-2.5 text-xs font-bold tracking-tight text-[#18324A] sm:text-sm"
        >
          <motion.span
            whileHover={{ rotate: 180, scale: 1.1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-[#168DAB]/20 bg-gradient-to-br from-[#e5f5f9] to-[#d5f0f7] text-[#168DAB] shadow-sm transition-shadow group-hover:shadow-[0_0_16px_rgba(22,141,171,0.35)]"
          >
            <Compass size={19} className="transition-transform" />
          </motion.span>
          <div className="flex min-w-0 flex-col">
            <span className="truncate font-extrabold uppercase tracking-wider text-[#18324A] transition-colors group-hover:text-[#168DAB]">
              Panyam Lakshmi Narasimhudu
            </span>
          </div>
        </a>

        {/* Desktop Nav Items with Interactive Sliding Pill */}
        <div
          onMouseLeave={() => setHovered(null)}
          className="relative hidden items-center gap-1 rounded-xl bg-[#f0f8fa]/60 p-1 lg:flex"
        >
          {navItems.map((item) => {
            const id = item.toLowerCase();
            const isActive = active === id;
            const isHovered = hovered === id;

            return (
              <a
                key={item}
                href={`#${id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(id);
                }}
                onMouseEnter={() => setHovered(id)}
                aria-current={isActive ? 'location' : undefined}
                className={`relative z-10 rounded-lg px-3 py-1.5 text-xs font-semibold tracking-wide transition-colors duration-200 ${
                  isActive
                    ? 'text-[#0d6479]'
                    : isHovered
                    ? 'text-[#168DAB]'
                    : 'text-[#426276] hover:text-[#18324A]'
                }`}
              >
                {/* Active Pill Indicator (Smooth spring slide) */}
                {isActive && (
                  <motion.span
                    layoutId="activeNavPill"
                    transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-lg border border-[#168DAB]/25 bg-white shadow-[0_2px_12px_rgba(22,141,171,0.18)]"
                  />
                )}

                {/* Hover Pill Indicator */}
                {!isActive && isHovered && (
                  <motion.span
                    layoutId="hoverNavPill"
                    transition={{ type: 'spring', stiffness: 450, damping: 30 }}
                    className="absolute inset-0 -z-10 rounded-lg bg-[#e3f4f7]/80"
                  />
                )}

                {item}
              </a>
            );
          })}

          {/* Animated Resume Button */}
          <motion.a
            whileHover={{ scale: 1.05, y: -1 }}
            whileTap={{ scale: 0.98 }}
            href="/resume.pdf"
            download="Panyam_Lakshmi_Narasimhudu_Resume.pdf"
            className="group relative ml-1.5 inline-flex items-center gap-1.5 overflow-hidden rounded-lg bg-gradient-to-r from-[#F8C95C] via-[#f7d47f] to-[#F8C95C] px-3.5 py-1.5 text-xs font-bold text-[#18324A] shadow-[0_3px_12px_rgba(248,201,92,0.35)] transition-all hover:shadow-[0_4px_18px_rgba(248,201,92,0.55)]"
          >
            <Download size={13} className="transition-transform duration-200 group-hover:translate-y-0.5" />
            <span>Resume</span>
            <Sparkles size={11} className="text-[#966b0a] opacity-80" />
          </motion.a>
        </div>

        {/* Mobile Toggle Button */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          type="button"
          aria-label={open ? 'Close navigation' : 'Open navigation'}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          className="relative grid h-10 w-10 place-items-center rounded-xl border border-[#168DAB]/20 bg-[#f0f8fa] text-[#18324A] shadow-sm transition hover:bg-[#e4f5f8] lg:hidden"
          onClick={() => setOpen(!open)}
        >
          <AnimatePresence mode="wait">
            {open ? (
              <motion.span
                key="close"
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <X size={20} />
              </motion.span>
            ) : (
              <motion.span
                key="menu"
                initial={{ rotate: 90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: -90, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                <Menu size={20} />
              </motion.span>
            )}
          </AnimatePresence>
        </motion.button>

        {/* Seamless Animated Wave Line Accent on the bottom border */}
        <div className="absolute inset-x-0 bottom-0 h-[3px] overflow-hidden" aria-hidden="true">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="flex h-full w-[200%]"
          >
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#168DAB] via-50% via-[#4DB5CF] to-transparent" />
            <div className="h-full w-1/2 bg-gradient-to-r from-transparent via-[#168DAB] via-50% via-[#4DB5CF] to-transparent" />
          </motion.div>
        </div>
      </nav>

      {/* Mobile Animated Dropdown Drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="mt-2 overflow-hidden rounded-2xl border border-white/80 bg-white/95 p-3 shadow-[0_20px_50px_-10px_rgba(24,50,74,0.18)] backdrop-blur-2xl lg:hidden"
          >
            <div className="grid gap-1">
              {navItems.map((item, index) => {
                const id = item.toLowerCase();
                const isActive = active === id;

                return (
                  <motion.a
                    key={item}
                    initial={{ opacity: 0, x: -14 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04, duration: 0.2 }}
                    href={`#${id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      handleNavClick(id);
                    }}
                    className={`flex items-center justify-between rounded-xl px-4 py-2.5 text-sm font-semibold transition-all ${
                      isActive
                        ? 'border border-[#168DAB]/20 bg-gradient-to-r from-[#eaf6f8] to-[#f4fafb] text-[#117992] shadow-sm'
                        : 'text-[#426276] hover:bg-[#f4fafb] hover:text-[#18324A]'
                    }`}
                  >
                    <span>{item}</span>
                    {isActive && (
                      <motion.span
                        layoutId="mobileActiveDot"
                        className="h-2 w-2 rounded-full bg-[#168DAB] shadow-[0_0_8px_#168DAB]"
                      />
                    )}
                  </motion.a>
                );
              })}

              <motion.a
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navItems.length * 0.04 + 0.05 }}
                href="/resume.pdf"
                download="Panyam_Lakshmi_Narasimhudu_Resume.pdf"
                onClick={() => setOpen(false)}
                className="mt-2 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F8C95C] to-[#fad98d] py-3 text-sm font-bold text-[#18324A] shadow-md shadow-[#F8C95C]/30 transition hover:shadow-lg"
              >
                <Download size={15} />
                <span>Download Resume</span>
              </motion.a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
