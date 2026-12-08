const sprintSteps = [
  {
    step: '01',
    title: 'Scope & Architecture',
    summary: 'We align on product scope, data models, and delivery milestones before writing code.',
  },
  {
    step: '02',
    title: 'Weekly Sprints',
    summary: 'Clean, modular builds with staging previews every week so you see real progress early.',
  },
  {
    step: '03',
    title: 'Launch & Hardening',
    summary: 'Production deployment, security review, monitoring, and zero-downtime release.',
  },
  {
    step: '04',
    title: 'Ongoing Support',
    summary: 'Post-launch maintenance, performance tuning, and new feature iterations as you grow.',
  },
]

const trustNotes = [
  'WAT (UTC+1) · UK/EU & US East overlap',
  '100% IP transfer',
  'Day-1 GitHub repo access',
  'NDA on request',
]

export const Process = () => {
  return (
    <section id="methodology" className="py-20 md:py-28 bg-[#FAFAFA] border-t border-neutral-200">
      <div className="container-xl">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-neutral-500 block mb-3">
              [ 04 / How We Work ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-[#0A0A0A] tracking-[-0.03em] leading-tight">
              Clear milestones. Direct collaboration.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#525252] leading-relaxed max-w-sm sm:text-right">
            No account managers or bloated retainers. Just structured delivery from kickoff to launch.
          </p>
        </div>

        {/* 4-Step Delivery Flow */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-10 border-t border-neutral-200">
          {sprintSteps.map((item) => (
            <div key={item.step}>
              <span className="font-mono text-xs font-semibold text-[#0052FF] block mb-2.5">
                {item.step}
              </span>
              <h3 className="text-base sm:text-lg font-bold text-[#0A0A0A] tracking-tight mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#525252] leading-relaxed">
                {item.summary}
              </p>
            </div>
          ))}
        </div>

        {/* Quiet Editorial Trust Strip */}
        <div className="pt-8 border-t border-neutral-200/80 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center sm:justify-between gap-x-6 gap-y-2.5 text-xs font-mono text-neutral-500">
          {trustNotes.map((note) => (
            <span key={note}>{note}</span>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Process
