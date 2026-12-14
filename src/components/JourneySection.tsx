import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from 'motion/react';
import { PROCESS_HEADER, PROCESS_STEPS } from '../data/processSteps';
import { StepVisual3D } from './StepVisual3D';

export const JourneySection: React.FC = () => {
  const [activeStep, setActiveStep] = useState<number>(1);

  const timelineRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 70%', 'end 40%'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idAttr = entry.target.getAttribute('data-step-id');
            if (idAttr) {
              setActiveStep(Number(idAttr));
            }
          }
        });
      },
      {
        rootMargin: '-38% 0px -38% 0px',
        threshold: 0.05,
      }
    );

    PROCESS_STEPS.forEach((step) => {
      const el = stepRefs.current[step.id];
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section
      aria-labelledby="how-we-work-heading"
      className="relative min-h-screen overflow-x-clip bg-[#F8F9FC] text-[#161B24] transition-colors duration-300 dark:bg-[#1B2029] dark:text-[#F3F5F8]"
    >
      {/* Ambient architectural background glow (subtle, non-intrusive) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[520px] bg-gradient-to-b from-[#6B5CE7]/[0.06] via-transparent to-transparent dark:from-[#A99BFF]/[0.07]"
      />

      {/* Section Header */}
      <header className="relative z-20 mx-auto max-w-[1280px] px-6 pt-12 pb-10 sm:px-10 sm:pt-16 sm:pb-14 lg:px-12 lg:pt-20 lg:pb-16">
        <div className="max-w-2xl">
          <h1
            id="how-we-work-heading"
            className="font-display text-[clamp(2.25rem,4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.025em] text-[#161B24] [text-wrap:balance] dark:text-[#F3F5F8]"
          >
            {PROCESS_HEADER.title}
          </h1>
          <p className="mt-3 text-lg font-medium tracking-[-0.01em] text-[#4E586B] sm:text-xl dark:text-[#B4BDCC]">
            {PROCESS_HEADER.subtitle}
          </p>
        </div>

        {/* Crisp horizontal divider */}
        <div
          aria-hidden="true"
          className="mt-10 h-px w-full bg-[var(--hairline)] sm:mt-12"
        />
      </header>

      {/* Scroll Journey Timeline */}
      <div ref={timelineRef} className="relative pb-20 sm:pb-24 lg:pb-28">
        {/* Continuous Vertical Spine Track (Desktop centered, Mobile/Tablet left-aligned) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 left-6 sm:left-10 lg:left-1/2 lg:-translate-x-1/2"
        >
          <div className="relative h-full w-px bg-[#161B24]/10 dark:bg-[#F3F5F8]/10">
            <motion.div
              style={{
                scaleY: prefersReducedMotion ? 1 : smoothProgress,
                transformOrigin: 'top',
              }}
              className="h-full w-full bg-gradient-to-b from-[#6B5CE7] via-[#8A7DFF] to-[#6B5CE7] dark:from-[#A99BFF] dark:via-[#C7BEFF] dark:to-[#A99BFF]"
            />
          </div>
        </div>

        {/* Five Journey Milestones */}
        <div className="flex flex-col">
          {PROCESS_STEPS.map((step, index) => {
            const isReversed = index % 2 === 1;
            const isAlternateBand = index % 2 === 1;
            const isActive = activeStep === step.id;
            const isReached = activeStep >= step.id;

            return (
              <div
                key={step.id}
                data-step-id={step.id}
                ref={(el) => {
                  stepRefs.current[step.id] = el;
                }}
                className={`relative transition-colors duration-300 ${
                  isAlternateBand
                    ? 'bg-[#EEF1F7]/65 dark:bg-[#222936]/75'
                    : 'bg-transparent'
                }`}
              >
                <div className="relative mx-auto max-w-[1280px] px-6 py-14 sm:px-10 sm:py-20 lg:px-12 lg:py-24">
                  {/* Timeline Milestone Node */}
                  <motion.div
                    aria-hidden="true"
                    initial={
                      prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }
                    }
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
                    className="absolute top-16 left-6 z-10 -translate-x-1/2 sm:top-22 sm:left-10 lg:top-1/2 lg:left-1/2 lg:-translate-y-1/2"
                  >
                    <div
                      className={`font-mono-tabular flex h-10 w-10 items-center justify-center rounded-full border text-sm font-semibold transition-all duration-300 ${
                        isActive
                          ? 'scale-110 border-[#6B5CE7] bg-[#6B5CE7] text-white shadow-[0_0_24px_rgba(107,92,231,0.38)] dark:border-[#A99BFF] dark:bg-[#A99BFF] dark:text-[#1B2029] dark:shadow-[0_0_26px_rgba(169,155,255,0.42)]'
                          : isReached
                            ? 'border-[#6B5CE7]/50 bg-white text-[#6B5CE7] dark:border-[#A99BFF]/55 dark:bg-[#2A3240] dark:text-[#A99BFF]'
                            : 'border-[var(--hairline)] bg-white text-[#4E586B] dark:bg-[#2A3240] dark:text-[#B4BDCC]'
                      }`}
                    >
                      {step.id}
                    </div>
                  </motion.div>

                  {/* Two-Column Journey Row */}
                  <div className="grid grid-cols-1 items-center gap-10 pl-8 sm:pl-12 lg:grid-cols-2 lg:gap-24 lg:pl-0">
                    {/* Copy Column */}
                    <motion.div
                      initial={
                        prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 26 }
                      }
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.18 }}
                      transition={{ duration: 0.72, ease: [0.25, 0.1, 0.25, 1] }}
                      className={`flex flex-col justify-center ${
                        isReversed ? 'lg:order-2 lg:pl-8' : 'lg:order-1 lg:pr-8'
                      }`}
                    >
                      <h2 className="font-display text-2xl font-bold leading-[1.2] tracking-[-0.02em] text-[#161B24] [text-wrap:balance] sm:text-3xl lg:text-[2rem] dark:text-[#F3F5F8]">
                        {step.title}
                      </h2>

                      <p className="mt-4 max-w-[54ch] text-base leading-[1.7] text-[#4E586B] sm:text-[1.0625rem] dark:text-[#B4BDCC]">
                        {step.description}
                      </p>
                    </motion.div>

                    {/* 3D SaaS Stage Column */}
                    <div
                      className={
                        isReversed ? 'lg:order-1 lg:pr-8' : 'lg:order-2 lg:pl-8'
                      }
                    >
                      <StepVisual3D
                        step={step}
                        isReversed={isReversed}
                        isActive={isActive}
                      />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
