import React, { useRef, useState } from 'react';
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import {
  Calculator,
  CalendarRange,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FileSignature,
  HardHat,
  KeyRound,
  Layers,
  MonitorCheck,
  PackageCheck,
  Rocket,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Truck,
  Video,
  Workflow,
} from 'lucide-react';
import { INDUSTRIES, STEP_1_WEBCAM_IMAGE, type ProcessStep } from '../data/processSteps';

interface StepVisual3DProps {
  step: ProcessStep;
  isReversed: boolean;
  isActive: boolean;
}

const STEP_ICONS = {
  1: Video,
  2: SlidersHorizontal,
  3: FileSignature,
  4: MonitorCheck,
  5: Rocket,
} as const;

const INDUSTRY_ICONS: Record<
  string,
  React.ComponentType<{ className?: string; strokeWidth?: number }>
> = {
  construction: HardHat,
  accounting: Calculator,
  it: Server,
  engineering: Compass,
  rental: KeyRound,
  logistics: Truck,
};

const EASY_EASE = [0.25, 0.1, 0.25, 1] as const;

function StepTwoPlanningCanvas({
  scopeMode,
  isRevealed,
}: {
  scopeMode: 'package' | 'custom';
  isRevealed: boolean;
}) {
  const scopeModules =
    scopeMode === 'package'
      ? [
          { title: 'Core Website', icon: Layers, active: true },
          { title: 'Automation', icon: Workflow, active: true },
          { title: 'Client Portal', icon: Server, active: false },
        ]
      : [
          { title: 'Custom Web App', icon: Layers, active: true },
          { title: 'Workflow Sync', icon: Workflow, active: true },
          { title: 'API & Portal', icon: Server, active: true },
        ];

  const milestones = ['Stage 1', 'Stage 2', 'Stage 3', 'Stage 4'];

  const deliverables =
    scopeMode === 'package'
      ? ['Selected Package', 'Timeline Plan', 'Fixed Quote']
      : ['Tailored Spec', 'Custom Architecture', 'Milestone Schedule'];

  return (
    <div
      role="img"
      aria-label="Interactive project plan showing scope, milestones, and deliverables coming together"
      className="relative flex min-h-[370px] sm:aspect-[4/3] w-full flex-col justify-between gap-3 overflow-hidden bg-[#F4F6FB] px-4 pt-4 pb-16 sm:px-6 sm:pt-5 sm:pb-14 dark:bg-[#1E2531]"
    >
      {/* Top Plan Header Strip */}
      <div className="flex items-center justify-between border-b border-[var(--hairline)] pb-3">
        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#6B5CE7]/15 text-[#6B5CE7] dark:bg-[#A99BFF]/20 dark:text-[#A99BFF]">
            <Layers className="h-3.5 w-3.5" strokeWidth={2} />
          </span>
          <span className="font-display text-xs font-semibold text-[#161B24] dark:text-[#F3F5F8]">
            {scopeMode === 'package' ? 'Package Plan' : 'Custom Build Plan'}
          </span>
        </div>

        <span className="font-mono-tabular text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
          {scopeMode === 'package' ? '3 Stages' : '4 Stages'}
        </span>
      </div>

      {/* Middle Zone 1: Scope Building Blocks */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center justify-between text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
          <span>Scope</span>
          <span className="font-mono-tabular">
            {scopeMode === 'package' ? '2 / 3 Modules' : '3 / 3 Modules'}
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 sm:gap-2.5">
          {scopeModules.map((mod, idx) => {
            const ModIcon = mod.icon;
            return (
              <motion.div
                key={mod.title}
                initial={{ opacity: 0, y: 12 }}
                animate={{
                  opacity: isRevealed ? (mod.active ? 1 : 0.48) : 0,
                  y: isRevealed ? 0 : 12,
                }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + idx * 0.08,
                  ease: EASY_EASE,
                }}
                className={`flex flex-col gap-2 rounded-xl border p-2.5 sm:p-3 transition-colors ${
                  mod.active
                    ? 'border-[#6B5CE7]/35 bg-white shadow-sm dark:border-[#A99BFF]/40 dark:bg-[#2A3240]'
                    : 'border-dashed border-[var(--hairline)] bg-white/40 dark:bg-[#222936]/50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <ModIcon
                    className={`h-3.5 w-3.5 ${
                      mod.active
                        ? 'text-[#6B5CE7] dark:text-[#A99BFF]'
                        : 'text-[#4E586B] dark:text-[#B4BDCC]'
                    }`}
                    strokeWidth={2}
                  />
                  {mod.active && (
                    <CheckCircle2
                      className="h-3.5 w-3.5 text-[#6B5CE7] dark:text-[#A99BFF]"
                      strokeWidth={2}
                    />
                  )}
                </div>
                <span className="text-[11px] font-semibold leading-tight text-[#161B24] dark:text-[#F3F5F8]">
                  {mod.title}
                </span>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Middle Zone 2: Connected Milestones Track */}
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
          <CalendarRange className="h-3.5 w-3.5 text-[#6B5CE7] dark:text-[#A99BFF]" strokeWidth={2} />
          <span>Milestones</span>
        </div>

        <div className="rounded-xl border border-[var(--hairline)] bg-white px-2 py-3 sm:px-4 dark:bg-[#2A3240]">
          <div className="relative grid grid-cols-4 items-start">
            {/* Base track centered precisely through the 24px (h-6) stage circles at top-3 */}
            <div
              aria-hidden="true"
              className="absolute top-3 right-[12.5%] left-[12.5%] h-0.5 -translate-y-1/2 rounded-full bg-[#161B24]/10 dark:bg-[#F3F5F8]/12"
            />
            {/* Illuminated connector line */}
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0 }}
              animate={{
                scaleX: isRevealed ? (scopeMode === 'package' ? 0.67 : 1) : 0,
              }}
              transition={{ duration: 0.85, delay: 0.18, ease: EASY_EASE }}
              style={{ transformOrigin: 'left' }}
              className="absolute top-3 right-[12.5%] left-[12.5%] h-0.5 -translate-y-1/2 rounded-full bg-[#6B5CE7] dark:bg-[#A99BFF]"
            />

            {milestones.map((m, idx) => {
              const stageActive = idx < 3 || scopeMode === 'custom';
              return (
                <motion.div
                  key={m}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{
                    opacity: isRevealed ? 1 : 0,
                    y: isRevealed ? 0 : 8,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.18 + idx * 0.08,
                    ease: EASY_EASE,
                  }}
                  className="relative z-10 flex flex-col items-center gap-1.5"
                >
                  <span
                    className={`font-mono-tabular flex h-6 w-6 items-center justify-center rounded-full border text-[11px] font-semibold ring-4 ring-white transition-colors dark:ring-[#2A3240] ${
                      stageActive
                        ? 'border-[#6B5CE7] bg-[#6B5CE7] text-white dark:border-[#A99BFF] dark:bg-[#A99BFF] dark:text-[#1B2029]'
                        : 'border-[var(--hairline)] bg-[#EEF1F7] text-[#4E586B] dark:bg-[#222936] dark:text-[#B4BDCC]'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <span className="font-mono-tabular whitespace-nowrap text-[10.5px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
                    {m}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Bottom Zone 3: Deliverables */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
          <PackageCheck className="h-3.5 w-3.5 text-[#6B5CE7] dark:text-[#A99BFF]" strokeWidth={2} />
          <span>Deliverables</span>
        </div>

        <div className="grid grid-cols-3 gap-2">
          {deliverables.map((item, idx) => (
            <motion.div
              key={item}
              initial={{ opacity: 0, y: 8 }}
              animate={{
                opacity: isRevealed ? 1 : 0,
                y: isRevealed ? 0 : 8,
              }}
              transition={{
                duration: 0.45,
                delay: 0.3 + idx * 0.07,
                ease: EASY_EASE,
              }}
              className="flex items-center gap-1.5 rounded-lg border border-[var(--hairline)] bg-white/90 px-2.5 py-1.5 dark:bg-[#2A3240]/90"
            >
              <Check
                className="h-3 w-3 shrink-0 text-[#6B5CE7] dark:text-[#A99BFF]"
                strokeWidth={2.5}
              />
              <span className="truncate text-[10.5px] font-medium text-[#161B24] dark:text-[#F3F5F8]">
                {item}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StepSaasInfographic({
  stepId,
  isRevealed,
  scopeMode,
  onScopeModeChange,
}: {
  stepId: number;
  isRevealed: boolean;
  scopeMode: 'package' | 'custom';
  onScopeModeChange: (mode: 'package' | 'custom') => void;
}) {
  const [isSigned, setIsSigned] = useState<boolean>(true);
  const [reviewChecks, setReviewChecks] = useState<boolean[]>([true, true, false]);
  const [supportTier, setSupportTier] = useState<number>(1);
  const [webcamError, setWebcamError] = useState<boolean>(false);

  if (stepId === 1) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 10 }}
        animate={{
          opacity: isRevealed ? 1 : 0,
          scale: isRevealed ? 1 : 0.94,
          y: isRevealed ? 0 : 10,
        }}
        transition={{ duration: 0.65, delay: 0.15, ease: EASY_EASE }}
        className="relative h-28 w-28 overflow-hidden rounded-xl bg-[#222936] sm:h-32 sm:w-32"
      >
        {!webcamError ? (
          <img
            src={STEP_1_WEBCAM_IMAGE}
            alt="Video call participant webcam view"
            referrerPolicy="no-referrer"
            onError={() => setWebcamError(true)}
            className="h-full w-full object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#2A3240]">
            <Video className="h-7 w-7 text-[#A99BFF]" strokeWidth={1.75} />
          </div>
        )}
      </motion.div>
    );
  }

  if (stepId === 2) {
    const bars =
      scopeMode === 'package'
        ? [
            { label: 'Scope', value: 0.72 },
            { label: 'Budget', value: 0.85 },
            { label: 'Timeline', value: 0.9 },
          ]
        : [
            { label: 'Scope', value: 0.96 },
            { label: 'Budget', value: 0.64 },
            { label: 'Timeline', value: 0.7 },
          ];

    return (
      <div className="flex flex-col gap-2.5 min-w-[235px]">
        <div className="grid grid-cols-2 gap-1 rounded-lg bg-[#EEF1F7] p-1 dark:bg-[#222936]">
          <button
            type="button"
            onClick={() => onScopeModeChange('package')}
            aria-pressed={scopeMode === 'package'}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              scopeMode === 'package'
                ? 'bg-white text-[#6B5CE7] shadow-sm dark:bg-[#2A3240] dark:text-[#A99BFF]'
                : 'text-[#4E586B] dark:text-[#B4BDCC]'
            }`}
          >
            Package
          </button>
          <button
            type="button"
            onClick={() => onScopeModeChange('custom')}
            aria-pressed={scopeMode === 'custom'}
            className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors whitespace-nowrap ${
              scopeMode === 'custom'
                ? 'bg-white text-[#6B5CE7] shadow-sm dark:bg-[#2A3240] dark:text-[#A99BFF]'
                : 'text-[#4E586B] dark:text-[#B4BDCC]'
            }`}
          >
            Custom
          </button>
        </div>

        <div className="flex flex-col gap-1.5">
          {bars.map((row, idx) => (
            <div key={row.label} className="flex items-center gap-2.5">
              <span className="w-14 text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
                {row.label}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#161B24]/10 dark:bg-[#F3F5F8]/12">
                <motion.div
                  className="h-full w-full rounded-full bg-[#6B5CE7] dark:bg-[#A99BFF]"
                  style={{ transformOrigin: 'left' }}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: isRevealed ? row.value : 0 }}
                  transition={{
                    duration: 0.7,
                    delay: 0.12 + idx * 0.08,
                    ease: EASY_EASE,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (stepId === 3) {
    return (
      <div className="flex items-center gap-4">
        <div className="relative flex h-14 w-14 shrink-0 items-center justify-center">
          <svg viewBox="0 0 48 48" className="h-14 w-14 -rotate-90" aria-hidden="true">
            <circle
              cx="24"
              cy="24"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.2"
              className="text-[#161B24]/10 dark:text-[#F3F5F8]/12"
            />
            <motion.circle
              cx="24"
              cy="24"
              r="18"
              fill="none"
              stroke="currentColor"
              strokeWidth="4.2"
              strokeLinecap="round"
              strokeDasharray="113.1"
              initial={{ strokeDashoffset: 113.1 }}
              animate={{
                strokeDashoffset: isRevealed && isSigned ? 56.55 : 113.1,
              }}
              transition={{ duration: 0.85, delay: 0.15, ease: EASY_EASE }}
              className="text-[#6B5CE7] dark:text-[#A99BFF]"
            />
          </svg>
          <span className="font-mono-tabular absolute text-[11px] font-semibold text-[#161B24] dark:text-[#F3F5F8]">
            50%
          </span>
        </div>

        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2 text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
            <span>Quote</span>
            <span aria-hidden="true">·</span>
            <span>Sign</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono-tabular text-[#6B5CE7] dark:text-[#A99BFF]">50%</span>
          </div>

          <button
            type="button"
            onClick={() => setIsSigned((v) => !v)}
            aria-pressed={isSigned}
            aria-label="Sign agreement"
            className="flex items-center justify-between gap-3 rounded-lg border border-[var(--hairline)] bg-[#EEF1F7]/85 px-3 py-1.5 transition-colors hover:border-[#6B5CE7]/40 dark:bg-[#222936]/90 dark:hover:border-[#A99BFF]/45"
          >
            <svg viewBox="0 0 64 22" className="h-4 w-14" fill="none" aria-hidden="true">
              <motion.path
                d="M4 16 C 11 4, 17 20, 24 10 C 29 3, 33 17, 41 11 C 47 7, 52 14, 60 9"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{
                  pathLength: isRevealed ? (isSigned ? 1 : 0.2) : 0,
                }}
                transition={{ duration: 0.85, delay: 0.2, ease: EASY_EASE }}
                className="text-[#6B5CE7] dark:text-[#A99BFF]"
              />
            </svg>
            <span
              className={`flex h-4 w-4 items-center justify-center rounded-full transition-colors ${
                isSigned
                  ? 'bg-[#6B5CE7] text-white dark:bg-[#A99BFF] dark:text-[#1B2029]'
                  : 'bg-[#161B24]/12 text-transparent dark:bg-[#F3F5F8]/14'
              }`}
            >
              <Check className="h-2.5 w-2.5" strokeWidth={2.5} />
            </span>
          </button>
        </div>
      </div>
    );
  }

  if (stepId === 4) {
    const labels = ['Test', 'Feedback', 'Revisions'];
    const completedCount = reviewChecks.filter(Boolean).length;
    const progressPct = completedCount === 3 ? 100 : 50 + completedCount * 15;

    return (
      <div className="flex flex-col gap-2.5 min-w-[235px]">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            {labels.map((label, idx) => {
              const checked = reviewChecks[idx];
              return (
                <motion.button
                  key={label}
                  type="button"
                  initial={{ opacity: 0, y: 6 }}
                  animate={{
                    opacity: isRevealed ? 1 : 0,
                    y: isRevealed ? 0 : 6,
                  }}
                  transition={{
                    duration: 0.45,
                    delay: 0.1 + idx * 0.07,
                    ease: EASY_EASE,
                  }}
                  onClick={() =>
                    setReviewChecks((prev) =>
                      prev.map((val, i) => (i === idx ? !val : val))
                    )
                  }
                  aria-pressed={checked}
                  className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[11px] font-medium transition-colors whitespace-nowrap ${
                    checked
                      ? 'bg-[#6B5CE7]/15 text-[#6B5CE7] dark:bg-[#A99BFF]/20 dark:text-[#A99BFF]'
                      : 'bg-[#EEF1F7] text-[#4E586B] dark:bg-[#222936] dark:text-[#B4BDCC]'
                  }`}
                >
                  <Check
                    className={`h-3 w-3 ${checked ? 'opacity-100' : 'opacity-30'}`}
                    strokeWidth={2.5}
                  />
                  <span>{label}</span>
                </motion.button>
              );
            })}
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#161B24]/10 dark:bg-[#F3F5F8]/12">
            <motion.div
              className="h-full w-full rounded-full bg-[#6B5CE7] dark:bg-[#A99BFF]"
              style={{ transformOrigin: 'left' }}
              initial={{ scaleX: 0 }}
              animate={{ scaleX: isRevealed ? progressPct / 100 : 0 }}
              transition={{ duration: 0.75, delay: 0.2, ease: EASY_EASE }}
            />
          </div>
          <span className="font-mono-tabular text-[11px] font-semibold text-[#161B24] dark:text-[#F3F5F8]">
            {progressPct}%
          </span>
        </div>
      </div>
    );
  }

  const supportOptions = ['Standard', 'Growth', 'Priority'];

  return (
    <div className="flex flex-col gap-2.5 min-w-[255px]">
      <div className="flex items-center justify-between gap-3 text-[11px] font-medium text-[#4E586B] dark:text-[#B4BDCC]">
        <div className="flex items-center gap-1.5">
          <Rocket className="h-3.5 w-3.5 text-[#6B5CE7] dark:text-[#A99BFF]" strokeWidth={2} />
          <span>Go live</span>
          <span aria-hidden="true">·</span>
          <span>Support</span>
        </div>
        <div
          className="flex items-center gap-1.5 text-[#4E586B] dark:text-[#B4BDCC]"
          aria-hidden="true"
        >
          {INDUSTRIES.map((ind, idx) => {
            const Icon = INDUSTRY_ICONS[ind.id];
            return (
              <motion.span
                key={ind.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{
                  opacity: isRevealed ? 0.85 : 0,
                  y: isRevealed ? 0 : 4,
                }}
                transition={{
                  duration: 0.4,
                  delay: 0.1 + idx * 0.05,
                  ease: EASY_EASE,
                }}
              >
                <Icon className="h-3 w-3" strokeWidth={1.8} />
              </motion.span>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5" role="group" aria-label="Support options">
        {supportOptions.map((option, idx) => {
          const active = supportTier === idx;
          return (
            <motion.button
              key={option}
              type="button"
              initial={{ opacity: 0, y: 6 }}
              animate={{
                opacity: isRevealed ? 1 : 0,
                y: isRevealed ? 0 : 6,
              }}
              transition={{
                duration: 0.45,
                delay: 0.18 + idx * 0.07,
                ease: EASY_EASE,
              }}
              onClick={() => setSupportTier(idx)}
              aria-pressed={active}
              className={`flex items-center justify-center gap-1 rounded-lg border px-2 py-1.5 text-[11px] font-semibold transition-colors whitespace-nowrap ${
                active
                  ? 'border-[#6B5CE7] bg-[#6B5CE7]/15 text-[#6B5CE7] dark:border-[#A99BFF] dark:bg-[#A99BFF]/20 dark:text-[#A99BFF]'
                  : 'border-[var(--hairline)] bg-[#EEF1F7]/70 text-[#4E586B] dark:bg-[#222936] dark:text-[#B4BDCC]'
              }`}
            >
              <ShieldCheck className="h-3 w-3 shrink-0" strokeWidth={2} />
              <span>{option}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

export const StepVisual3D: React.FC<StepVisual3DProps> = ({
  step,
  isReversed,
  isActive,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isInView = useInView(containerRef, { once: true, amount: 0.25 });
  const isRevealed = Boolean(prefersReducedMotion || isInView);

  const [imageError, setImageError] = useState(false);
  const [scopeMode, setScopeMode] = useState<'package' | 'custom'>('package');

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'center center', 'end start'],
  });

  const baseRotateY = isReversed ? -10 : 10;
  const scrollRotateX = useTransform(scrollYProgress, [0, 0.5, 1], [11, 0, -7]);
  const scrollRotateY = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [baseRotateY, 0, -baseRotateY * 0.5]
  );
  const scrollScale = useTransform(scrollYProgress, [0, 0.45, 1], [0.92, 1, 0.96]);
  const scrollYOffset = useTransform(scrollYProgress, [0, 0.5, 1], [30, 0, -22]);

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const smoothPointerX = useSpring(pointerX, { stiffness: 180, damping: 24 });
  const smoothPointerY = useSpring(pointerY, { stiffness: 180, damping: 24 });

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(nx * 9);
    pointerY.set(-ny * 7);
  };

  const handlePointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  const Icon = STEP_ICONS[step.id as keyof typeof STEP_ICONS] ?? Video;

  return (
    <motion.div
      ref={containerRef}
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.75, delay: 0.08, ease: EASY_EASE }}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="perspective-stage relative py-6 md:py-8"
    >
      <motion.div
        style={
          prefersReducedMotion
            ? undefined
            : {
                rotateX: scrollRotateX,
                rotateY: scrollRotateY,
                scale: scrollScale,
                y: scrollYOffset,
              }
        }
        className="preserve-3d relative mx-auto w-full max-w-[560px]"
      >
        <motion.div
          style={
            prefersReducedMotion
              ? undefined
              : {
                  rotateX: smoothPointerY,
                  rotateY: smoothPointerX,
                }
          }
          className="preserve-3d relative"
        >
          {/* Back architectural depth plinth (-28px Z) */}
          <div
            aria-hidden="true"
            style={{ transform: 'translateZ(-28px)' }}
            className={`absolute -inset-3 sm:-inset-4 rounded-3xl border border-[var(--hairline)] bg-[#EEF1F7] dark:bg-[#222936] transition-opacity duration-300 ${
              isActive ? 'opacity-100' : 'opacity-75'
            }`}
          />

          {/* Primary 3D SaaS Window Surface (0px Z) */}
          <div
            style={{
              transform: 'translateZ(0px)',
              boxShadow: 'var(--card-shadow)',
            }}
            className="preserve-3d relative overflow-hidden rounded-2xl border border-[var(--hairline)] bg-white dark:bg-[#2A3240]"
          >
            {/* Top specular rim highlight */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent transition-opacity duration-300 to-transparent ${
                isActive
                  ? 'via-[#6B5CE7]/75 dark:via-[#A99BFF]/80 opacity-100'
                  : 'via-[#6B5CE7]/25 dark:via-[#A99BFF]/25 opacity-60'
              }`}
            />

            {/* Minimalist SaaS App Chrome Bar */}
            <div className="flex items-center justify-between border-b border-[var(--hairline)] px-4 py-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[#161B24]/15 dark:bg-[#F3F5F8]/18" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#161B24]/15 dark:bg-[#F3F5F8]/18" />
                <span className="h-2.5 w-2.5 rounded-full bg-[#161B24]/15 dark:bg-[#F3F5F8]/18" />
              </div>

              <div className="flex items-center gap-2" aria-hidden="true">
                <span className="h-2 w-20 rounded-full bg-[#161B24]/8 dark:bg-[#F3F5F8]/10" />
                <span
                  className={`h-2 w-6 rounded-full transition-colors duration-300 ${
                    isActive
                      ? 'bg-[#6B5CE7] dark:bg-[#A99BFF]'
                      : 'bg-[#161B24]/12 dark:bg-[#F3F5F8]/15'
                  }`}
                />
              </div>
            </div>

            {/* Step 2 uses interactive SaaS planning infographic & cards; all other steps use real photography */}
            {step.id === 2 || !step.imageSrc ? (
              <StepTwoPlanningCanvas scopeMode={scopeMode} isRevealed={isRevealed} />
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#222936]">
                {!imageError ? (
                  <img
                    src={step.imageSrc}
                    alt={step.imageAlt}
                    referrerPolicy="no-referrer"
                    loading={step.id <= 2 ? 'eager' : 'lazy'}
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover transition-transform duration-700 ease-out"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#222936] via-[#2A3240] to-[#1B2029]">
                    <Icon className="h-14 w-14 text-[#A99BFF]/70" strokeWidth={1.5} />
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1B2029]/45 via-transparent to-transparent"
                />
              </div>
            )}
          </div>

          {/* Floating 3D Step Icon / +10m Timer Anchor (56px Z) */}
          {step.id === 1 ? (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 10 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASY_EASE }}
              style={{
                transform: 'translateZ(56px)',
                boxShadow: 'var(--plane-shadow)',
              }}
              className={`absolute -top-4 ${
                isReversed ? '-left-3 sm:-left-5' : '-right-3 sm:-right-5'
              } flex items-center gap-2 rounded-xl border border-[var(--hairline)] bg-white/95 px-3 py-2 backdrop-blur-md transition-colors duration-300 dark:bg-[#2A3240]/95 ${
                isActive
                  ? 'text-[#6B5CE7] dark:text-[#A99BFF]'
                  : 'text-[#4E586B] dark:text-[#B4BDCC]'
              }`}
            >
              <Clock className="h-4 w-4" strokeWidth={2.1} />
              <span className="font-mono-tabular text-xs font-semibold text-[#161B24] dark:text-[#F3F5F8]">
                + 10m
              </span>
            </motion.div>
          ) : (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
              animate={{ opacity: isRevealed ? 1 : 0, y: isRevealed ? 0 : 10 }}
              transition={{ duration: 0.55, delay: 0.16, ease: EASY_EASE }}
              style={{
                transform: 'translateZ(56px)',
                boxShadow: 'var(--plane-shadow)',
              }}
              className={`absolute -top-4 ${
                isReversed ? '-left-3 sm:-left-5' : '-right-3 sm:-right-5'
              } flex h-12 w-12 items-center justify-center rounded-xl border border-[var(--hairline)] bg-white/95 backdrop-blur-md transition-colors duration-300 dark:bg-[#2A3240]/95 ${
                isActive
                  ? 'text-[#6B5CE7] dark:text-[#A99BFF]'
                  : 'text-[#4E586B] dark:text-[#B4BDCC]'
              }`}
              aria-hidden="true"
            >
              <Icon className="h-5 w-5" strokeWidth={1.85} />
            </motion.div>
          )}

          {/* Floating 3D Interactive SaaS Infographic / Webcam Plane (40px Z) */}
          <div
            style={{
              transform: 'translateZ(40px)',
              boxShadow: 'var(--plane-shadow)',
            }}
            className={`absolute -bottom-5 ${
              isReversed ? '-right-2 sm:-right-5' : '-left-2 sm:-left-5'
            } rounded-2xl border border-[var(--hairline)] bg-white/95 backdrop-blur-md dark:bg-[#2A3240]/95 ${
              step.id === 1 ? 'p-1.5' : 'p-3.5'
            }`}
          >
            <StepSaasInfographic
              stepId={step.id}
              isRevealed={isRevealed}
              scopeMode={scopeMode}
              onScopeModeChange={setScopeMode}
            />
          </div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
};
