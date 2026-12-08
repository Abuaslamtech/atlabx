import { useState } from 'react'
import { FileText } from 'lucide-react'
import ArchitecturePlaybookModal from './ArchitecturePlaybookModal'

const PlaybookTrigger = () => {
  const [showPlaybook, setShowPlaybook] = useState(false)

  const handleScrollToContact = () => {
    const target = document.querySelector('#contact')
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 76
      window.scrollTo({ top, behavior: 'smooth' })
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setShowPlaybook(true)}
        className="text-sm font-medium text-zinc-400 hover:text-white transition-colors flex items-center gap-2 cursor-pointer"
      >
        <FileText size={14} />
        <span>View Playbook</span>
      </button>

      {showPlaybook && (
        <ArchitecturePlaybookModal
          onClose={() => setShowPlaybook(false)}
          onBookCall={handleScrollToContact}
        />
      )}
    </>
  )
}

export default PlaybookTrigger
