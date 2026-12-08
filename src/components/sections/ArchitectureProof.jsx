const standards = [
  {
    number: '01',
    title: 'Data Integrity & Reliability',
    description:
      'Strict transaction locking, idempotent retries, and clear audit logs so critical state stays accurate under concurrent load or timeouts.',
  },
  {
    number: '02',
    title: 'Offline-Ready Mobile & Edge',
    description:
      'Local-first storage on device so critical workflows keep running when cellular or power drops, syncing cleanly once connectivity returns.',
  },
  {
    number: '03',
    title: 'Clean Releases & Ownership',
    description:
      'Typed APIs, automated checks, and staged deployments, with direct senior engineering ownership and full repository access from day one.',
  },
]

export const ArchitectureProof = () => {
  return (
    <section id="architecture" className="py-20 md:py-28 bg-[#09090B] text-white relative overflow-hidden">
      {/* Subtle architectural grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.035]"
        style={{
          backgroundImage: `linear-gradient(to right, #FFFFFF 1px, transparent 1px), linear-gradient(to bottom, #FFFFFF 1px, transparent 1px)`,
          backgroundSize: '48px 48px',
        }}
      />

      <div className="container-xl relative z-10">
        {/* Top Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-12 sm:mb-14">
          <div className="max-w-2xl">
            <span className="font-mono text-xs font-semibold tracking-widest uppercase text-blue-400 block mb-3">
              [ 03 / Engineering Standards ]
            </span>
            <h2 className="text-3xl sm:text-5xl font-bold text-white tracking-[-0.03em] leading-tight">
              Built to hold up in production.
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 leading-relaxed max-w-sm sm:text-right">
            Practical engineering standards we apply across mobile, web, and backend systems.
          </p>
        </div>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10 lg:gap-12 pt-10 border-t border-white/15">
          {standards.map((item) => (
            <div key={item.number}>
              <span className="font-mono text-xs font-semibold text-blue-400 block mb-3">
                {item.number}
              </span>
              <h3 className="text-xl font-bold text-white tracking-tight mb-2.5">
                {item.title}
              </h3>
              <p className="text-sm sm:text-[15px] text-zinc-300 leading-relaxed font-normal">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default ArchitectureProof
