import { useEffect, useState } from 'react'
import { Check, Wrench } from 'lucide-react'
import { AnimatePresence, motion } from 'motion/react'

export type ProcessStep = {
  step: number
  title: string
  shortTitle: string
  description: string
}

export const SERVICE_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Contact Us',
    shortTitle: 'Contact\nUs',
    description: 'Call or WhatsApp +91 8809512270 and tell us about your TV problem.',
  },
  {
    step: 2,
    title: 'Problem Diagnosis',
    shortTitle: 'Problem\nDiagnosis',
    description: 'Our technician assesses the symptoms and identifies the likely source of the fault.',
  },
  {
    step: 3,
    title: 'Repair Recommendation',
    shortTitle: 'Repair\nRecommend',
    description: 'We explain the issue and recommend the appropriate repair or replacement.',
  },
  {
    step: 4,
    title: 'Customer Approval',
    shortTitle: 'Customer\nApproval',
    description: 'Repair work proceeds after the customer approves the recommended service.',
  },
  {
    step: 5,
    title: 'Professional Repair',
    shortTitle: 'Professional\nRepair',
    description: 'The required component or board-level repair is carried out by the technician.',
  },
  {
    step: 6,
    title: 'Testing',
    shortTitle: 'Testing',
    description: 'The TV is tested for picture, sound, connectivity and other relevant functions.',
  },
  {
    step: 7,
    title: 'Service Completion',
    shortTitle: 'Service\nComplete',
    description: 'Once the repair is completed and tested, the TV is handed back to the customer.',
  },
]

function MilestoneNode({
  step,
  state,
  size = 'md',
}: {
  step: number
  state: 'completed' | 'active' | 'upcoming'
  size?: 'sm' | 'md'
}) {
  const boxSize = size === 'sm' ? 'size-11 rounded-xl' : 'size-12 rounded-2xl lg:size-13'
  const badgeSize = size === 'sm' ? 'size-5 rounded-[5px]' : 'size-6 rounded-md'

  return (
    <motion.span
      animate={{
        scale: state === 'active' ? 1.08 : 1,
      }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className={`relative z-10 grid place-items-center border-2 transition-colors duration-300 ${boxSize} ${
        state === 'active'
          ? 'border-[#ff5c3e] bg-[#ff5c3e] shadow-[0_8px_22px_rgba(255,92,62,0.34)]'
          : state === 'completed'
            ? 'border-[#ff7648] bg-[#fff1ea]'
            : 'border-[#dfe5e2] bg-[#f8faf9]'
      }`}
    >
      {state === 'active' && (
        <motion.span
          aria-hidden="true"
          initial={{ opacity: 0.45, scale: 1 }}
          animate={{ opacity: 0, scale: 1.45 }}
          transition={{ duration: 1.4, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 rounded-[inherit] border-2 border-[#ff5c3e]"
        />
      )}
      {state === 'upcoming' ? (
        <span className="font-display text-xs font-extrabold text-[#8a9896]">{step}</span>
      ) : (
        <span
          className={`grid place-items-center bg-[#28c76f] text-white shadow-xs ${badgeSize} ${
            state === 'active' ? 'ring-2 ring-white/80' : ''
          }`}
        >
          <Check className="size-3.5 stroke-[3]" aria-hidden="true" />
        </span>
      )}
    </motion.span>
  )
}

export function ServiceProcessTracker() {
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % SERVICE_PROCESS_STEPS.length)
    }, 2000)
    return () => clearInterval(timer)
  }, [])

  const currentStep = SERVICE_PROCESS_STEPS[activeIndex]
  const progressRatio = activeIndex / (SERVICE_PROCESS_STEPS.length - 1)

  return (
    <div className="rounded-3xl border border-[#e6eae6] bg-white p-5 shadow-[0_14px_40px_rgba(20,43,43,0.05)] sm:p-8">
      {/* Card Header */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-xl bg-[#fff2ec] text-[#ff5c3e]">
              <Wrench className="size-4" aria-hidden="true" />
            </span>
            <h3 className="font-display text-lg font-extrabold text-[#142b2b] sm:text-xl">
              7-Step Service Tracker
            </h3>
          </div>
          <p className="mt-1.5 text-xs text-[#647271] sm:text-sm">
            Every TV repair moves through 7 clear milestones — from first call to tested completion.
          </p>
        </div>
        <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[#ffd8c7] bg-[#fff5f0] px-3 py-1 font-display text-xs font-extrabold text-[#e54e34]">
          Step {currentStep.step} of {SERVICE_PROCESS_STEPS.length}
        </span>
      </div>

      {/* Desktop Horizontal Milestone Tracker */}
      <div className="mt-8 hidden md:block">
        <div className="relative">
          {/* Connecting track behind milestone squares */}
          <div
            aria-hidden="true"
            className="absolute left-[calc(100%/14)] right-[calc(100%/14)] top-6 h-[2.5px] -translate-y-1/2 rounded-full bg-[#f3dfd5] lg:top-[26px]"
          >
            <motion.div
              className="h-full w-full origin-left rounded-full bg-[#ff5c3e]"
              animate={{ scaleX: progressRatio }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          <div className="grid grid-cols-7 gap-2">
            {SERVICE_PROCESS_STEPS.map((item, idx) => {
              const state = idx < activeIndex ? 'completed' : idx === activeIndex ? 'active' : 'upcoming'
              return (
                <div
                  key={item.step}
                  aria-current={state === 'active' ? 'step' : undefined}
                  className="flex flex-col items-center text-center"
                >
                  <MilestoneNode step={item.step} state={state} />
                  <span
                    className={`mt-3 whitespace-pre-line text-xs font-bold leading-snug transition-colors ${
                      state === 'active'
                        ? 'text-[#ff5c3e]'
                        : state === 'completed'
                          ? 'text-[#142b2b]'
                          : 'text-[#7b8987]'
                    }`}
                  >
                    {item.shortTitle}
                  </span>
                </div>
              )
            })}
          </div>
        </div>

        {/* Active Step Detail Box */}
        <div className="mt-7 overflow-hidden rounded-2xl border border-[#ecefec] bg-[#f8faf9] px-6 py-4">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.step}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
            >
              <div className="flex items-center gap-3">
                <span className="shrink-0 rounded-lg bg-[#ff5c3e] px-2.5 py-1 font-display text-xs font-extrabold text-white">
                  Step {currentStep.step}
                </span>
                <h4 className="font-display text-base font-extrabold text-[#142b2b]">
                  {currentStep.title}
                </h4>
              </div>
              <p className="text-sm leading-6 text-[#4c5e5d]">{currentStep.description}</p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Mobile Vertical Milestone Tracker */}
      <div className="mt-6 md:hidden">
        {SERVICE_PROCESS_STEPS.map((item, idx) => {
          const state = idx < activeIndex ? 'completed' : idx === activeIndex ? 'active' : 'upcoming'
          const isLast = idx === SERVICE_PROCESS_STEPS.length - 1
          return (
            <div
              key={item.step}
              aria-current={state === 'active' ? 'step' : undefined}
              className="flex w-full items-stretch gap-3.5 text-left"
            >
              <div className="flex flex-col items-center">
                <MilestoneNode step={item.step} state={state} size="sm" />
                {!isLast && (
                  <div className="relative my-1 w-[2.5px] flex-1 overflow-hidden rounded-full bg-[#f3dfd5]">
                    <motion.div
                      className="h-full w-full origin-top bg-[#ff5c3e]"
                      animate={{ scaleY: idx < activeIndex ? 1 : 0 }}
                      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    />
                  </div>
                )}
              </div>

              <div
                className={`mb-2.5 flex-1 rounded-2xl border px-3.5 py-2.5 transition-colors duration-300 ${
                  state === 'active'
                    ? 'border-[#ffd4c2] bg-[#fff6f2]'
                    : state === 'completed'
                      ? 'border-[#e7ece8] bg-[#fafbfa]'
                      : 'border-transparent bg-transparent'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`font-display text-sm font-extrabold ${
                      state === 'active' ? 'text-[#ff5c3e]' : 'text-[#142b2b]'
                    }`}
                  >
                    Step {item.step} — {item.title}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-5 text-[#4c5e5d]">{item.description}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}
