import { motion, useReducedMotion } from 'framer-motion';
import FadeIn from './FadeIn';
import Magnet from './Magnet';
import TiltParallax from './TiltParallax';
import ContactButton from './ContactButton';
import { CONTACT_URL } from '../data/contact';

const NAV_LINKS = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Услуги', href: '#services' },
  { label: 'Кейсы', href: '#projects' },
  { label: 'Контакты', href: CONTACT_URL },
];

export default function HeroSection() {
  const shouldReduceMotion = useReducedMotion();
  return (
    <section className="relative h-screen flex flex-col" style={{ overflowX: 'clip' }}>
      {/* Navbar */}
      <FadeIn delay={0} y={-20} as="nav">
        <div className="flex justify-between items-center px-6 md:px-10 pt-6 md:pt-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[#D7E2EA] font-medium uppercase tracking-wider text-sm md:text-lg lg:text-[1.4rem] transition-opacity duration-200 hover:opacity-70"
            >
              {link.label}
            </a>
          ))}
        </div>
      </FadeIn>

      {/* Hero Heading */}
      <div className="overflow-hidden mt-6 sm:mt-4 md:-mt-5 px-6 md:px-10">
        <FadeIn delay={0.15} y={40}>
          <h1 className="hero-heading font-black uppercase tracking-tight leading-none whitespace-nowrap w-full text-[14vw] sm:text-[15vw] md:text-[16vw] lg:text-[17.5vw]">
            Эдгар
          </h1>
        </FadeIn>
      </div>

      {/* Portrait */}
      <FadeIn
        delay={0.6}
        y={30}
        className="absolute left-1/2 -translate-x-1/2 top-1/2 -translate-y-1/2 sm:top-auto sm:translate-y-0 sm:bottom-0 z-10 w-[280px] sm:w-[360px] md:w-[440px] lg:w-[520px]"
      >
        <motion.div
          className="relative"
          animate={shouldReduceMotion ? {} : { y: [0, -14, 0], scale: [1, 1.015, 1] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        >
          {!shouldReduceMotion && (
            <motion.div
              aria-hidden
              className="absolute inset-0 rounded-[32px] blur-2xl -z-10"
              style={{
                background: 'radial-gradient(circle, rgba(187,204,215,0.35), transparent 70%)',
              }}
              animate={{ opacity: [0.35, 0.75, 0.35] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}

          <TiltParallax maxTilt={8} disabled={!!shouldReduceMotion}>
            <Magnet padding={150} strength={3} activeTransition="transform 0.3s ease-out" inactiveTransition="transform 0.6s ease-in-out">
              <img
                src="/hero-photo.png"
                alt="Эдгар"
                className="relative w-full select-none rounded-[32px] shadow-2xl"
                style={{ aspectRatio: '4 / 5', objectFit: 'cover' }}
                draggable={false}
              />
            </Magnet>
          </TiltParallax>
        </motion.div>
      </FadeIn>

      {/* Bottom bar */}
      <div className="mt-auto flex justify-between items-end pb-7 sm:pb-8 md:pb-10 px-6 md:px-10 relative z-20">
        <FadeIn delay={0.35} y={20}>
          <p
            className="text-[#D7E2EA] font-light uppercase tracking-wide leading-snug max-w-[160px] sm:max-w-[220px] md:max-w-[260px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
          >
            внедрение ии в бизнес
          </p>
        </FadeIn>
        <FadeIn delay={0.5} y={20}>
          <ContactButton href={CONTACT_URL} />
        </FadeIn>
      </div>
    </section>
  );
}
