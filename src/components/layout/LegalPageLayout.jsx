import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'

const LegalPageLayout = ({ title, updated, sections }) => {
  return (
    <section className="pt-32 pb-24 md:pt-40 md:pb-32 bg-[#FAFAFA] min-h-[75vh]">
      <div className="container-xl max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-2 font-mono text-xs text-neutral-500 hover:text-[#0A0A0A] transition-colors mb-8"
        >
          <ArrowLeft size={14} />
          <span>Back to Home</span>
        </Link>

        <h1 className="text-3xl sm:text-5xl font-bold text-[#0A0A0A] tracking-[-0.03em] leading-tight">
          {title}
        </h1>
        <p className="font-mono text-xs text-neutral-500 mt-3 mb-10">
          {updated} · Abuaslam Tech Lab (AtlabX)
        </p>

        <div className="space-y-8 pt-8 border-t border-neutral-200">
          {sections.map((section) => (
            <div key={section.heading}>
              <h2 className="text-base sm:text-lg font-bold text-[#0A0A0A] tracking-tight mb-2">
                {section.heading}
              </h2>
              <p className="text-sm sm:text-base text-[#525252] leading-relaxed">
                {section.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default LegalPageLayout
