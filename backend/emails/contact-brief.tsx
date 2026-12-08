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

export interface ContactBriefEmailProps {
  name: string
  email: string
  message: string
  siteUrl?: string
}

export function ContactBriefEmail({
  name,
  email,
  message,
  siteUrl = '',
}: ContactBriefEmailProps) {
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
          <Preview>New project brief from {name}</Preview>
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
              Incoming Project Brief
            </Text>
            <Heading as="h1" className="text-2xl font-bold text-ink m-0 mb-5">
              New inquiry from {name}
            </Heading>

            <Section className="bg-canvas border border-solid border-[#E4E4E7] rounded-lg p-4 mb-6">
              <Text className="text-xs text-muted m-0 mb-1">
                <strong className="text-ink">Sender:</strong> {name}
              </Text>
              <Text className="text-xs text-muted m-0">
                <strong className="text-ink">Email:</strong> {email}
              </Text>
            </Section>

            <Text className="text-xs font-semibold uppercase tracking-wider text-muted m-0 mb-2">
              Project Details
            </Text>
            <Text className="text-sm leading-6 text-ink whitespace-pre-wrap m-0 mb-6">
              {message}
            </Text>

            <Hr className="border-t border-solid border-[#E4E4E7] my-6" />

            <Button
              href={`mailto:${email}?subject=${encodeURIComponent('Re: Your AtlabX Project Brief')}`}
              className="bg-ink text-white text-sm font-semibold px-5 py-3 rounded-lg no-underline text-center inline-block box-border"
            >
              Reply to {name}
            </Button>
          </Container>
        </Body>
      </Tailwind>
    </Html>
  )
}

ContactBriefEmail.PreviewProps = {
  name: 'Tariq Bello',
  email: 'tariq@acme-labs.com',
  message:
    'We are building a multi-currency B2B settlement wallet for West African merchants and need a senior team for an 8-week MVP build.',
} satisfies ContactBriefEmailProps

export default ContactBriefEmail
