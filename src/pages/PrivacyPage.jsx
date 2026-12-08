import LegalPageLayout from '../components/layout/LegalPageLayout'

const privacySections = [
  {
    heading: '1. Information We Collect',
    body: 'When you submit a project brief or request our Architecture Playbook, we collect only the details you provide (such as your name, work email address, and project description). We do not use third-party advertising trackers or sell your data.',
  },
  {
    heading: '2. How We Use Your Information',
    body: 'Your contact details are used solely to respond to your inquiry, deliver requested technical resources, and scope potential engineering engagements. Transactional emails are delivered via Resend.',
  },
  {
    heading: '3. Confidentiality & NDA Protection',
    body: 'All project briefs and technical materials shared with Abuaslam Tech Lab (operating as AtlabX) are treated as strictly confidential. Mutual NDAs are available on request before any detailed discovery.',
  },
  {
    heading: '4. Data Retention & Deletion',
    body: 'You may request access to, correction of, or deletion of your inquiry data at any time by emailing hello@atlabx.com.',
  },
]

const PrivacyPage = () => (
  <LegalPageLayout
    title="Privacy Policy"
    updated="Effective December 2026"
    sections={privacySections}
  />
)

export default PrivacyPage
