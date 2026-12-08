import LegalPageLayout from '../components/layout/LegalPageLayout'

const termsSections = [
  {
    heading: '1. Scope of Website',
    body: 'This website is operated by Abuaslam Tech Lab (operating as AtlabX) to present our software engineering capabilities, selected work, and direct contact channels. Content on this site is for informational purposes and does not constitute a binding offer.',
  },
  {
    heading: '2. Client Engagements & IP Ownership',
    body: 'All commercial software development is governed by a mutually signed Statement of Work (SOW) or Master Services Agreement (MSA). Unless otherwise agreed in writing, clients receive 100% intellectual property ownership of custom deliverables upon full payment.',
  },
  {
    heading: '3. Acceptable Use',
    body: 'You agree not to misuse our contact endpoints, attempt automated spam submissions, or interfere with the availability of this website or its supporting APIs.',
  },
  {
    heading: '4. Contact',
    body: 'For legal, billing, or contractual inquiries, contact hello@atlabx.com.',
  },
]

const TermsPage = () => (
  <LegalPageLayout
    title="Terms of Service"
    updated="Effective December 2026"
    sections={termsSections}
  />
)

export default TermsPage
