import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Tailwind,
  Text,
  pixelBasedPreset,
} from 'react-email'

export interface PlaybookEmailProps {
  siteUrl?: string
}

const pillars = [
  {
    number: '01',
    title: 'Double-Entry Ledger & Idempotency Pipeline',
    detail:
      'Cryptographic payload signing, Redis distributed locks with deterministic UUID idempotency keys, and row-level PostgreSQL ACID isolation.',
  },
  {
    number: '02',
    title: 'Local-First Durability & SQLite CRDT Sync',
    detail:
      'Embedded device storage, append-only write-ahead logs, and conflict-free delta reconciliation for uninterrupted offline operations.',
  },
  {
    number: '03',
    title: 'Zero-Downtime Blue/Green Deployments',
    detail:
      'Containerized staging pipelines, pre-flight schema migrations, health probes, and automated rollback circuit breakers.',
  },
]

export function PlaybookEmail({ siteUrl = '' }: PlaybookEmailProps) {
  const logoSrc = siteUrl ? `${siteUrl}/atlabx-logo.png` : '/static/atlabx-logo.png'

  return (
    <Html lang="en">
      <Tailwind
        config={{
          presets: [pixelBasedPreset],
          theme: {
            extend: {
              colors: {
                ink: '#0A0A0A',
                muted: '#525252',
                cobalt: '#0052FF',
                canvas: '#FAFAFA',
              },
            },
          },
        }}
      >
        <Head />
        <Body className="bg-canvas font-sans m-0 p-0">
          <Preview>AtlabX Architecture Playbook &amp; Sample Technical Scope</Preview>
          <Container className="max-w-[600px] mx-auto my-8 bg-white border border-solid border-[#E4E4E7] rounded-xl p-8">
            <Section className="mb-6">
              <Img
                src={logoSrc}
                alt="AtlabX"
                width="36"
                height="36"
                className="block rounded-lg"
              />
            </Section>

            <Text className="text-[11px] font-mono uppercase tracking-wider text-cobalt font-semibold m-0 mb-2">
              AtlabX Engineering Standards
            </Text>
            <Heading as="h1" className="text-2xl font-bold text-ink m-0 mb-3">
              Architecture Playbook &amp; Technical Scope
            </Heading>
            <Text className="text-sm leading-6 text-muted m-0 mb-6">
              Here is how we structure production contracts, database isolation, and zero-downtime cutovers before a single line of production code is merged.
            </Text>

            {pillars.map((pillar) => (
              <Section
                key={pillar.number}
                className="bg-canvas border border-solid border-[#E4E4E7] rounded-lg p-4 mb-3"
              >
                <Text className="text-xs font-mono font-bold text-cobalt m-0 mb-1">
                  PROTOCOL // {pillar.number}
                </Text>
                <Heading as="h2" className="text-sm font-bold text-ink m-0 mb-1">
                  {pillar.title}
                </Heading>
                <Text className="text-xs leading-5 text-muted m-0">
                  {pillar.detail}
                </Text>
              </Section>
            ))}

            <Hr className="border-t border-solid border-[#E4E4E7] my-6" />

            <Text className="text-sm leading-6 text-muted m-0 mb-5">
              Ready to scope your system with a principal engineer? Reply directly to this email or send us a note below.
            </Text>

            <Button
              href="mailto:hello@atlabx.com?subject=Project%20Brief"
              className="bg-ink text-white text-sm font-semibold px-5 py-3 rounded-lg no-underline text-center inline-block box-border"
            >
              Email Us Your Brief
            </Button>

            <Text className="text-[11px] text-muted mt-6 mb-0">
              Abuaslam Tech Lab (AtlabX) · Senior Software Engineering Studio
            </Text>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

PlaybookEmail.PreviewProps = {
  siteUrl: '',
} satisfies PlaybookEmailProps

export default PlaybookEmail
