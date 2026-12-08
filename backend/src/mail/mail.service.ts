import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { render } from 'react-email'
import { Resend } from 'resend'
import { ContactBriefEmail } from '../../emails/contact-brief'
import { PlaybookEmail } from '../../emails/playbook'

@Injectable()
export class MailService {
  private readonly logger = new Logger(MailService.name)
  private resend: Resend | null = null

  constructor(private readonly config: ConfigService) {}

  private getResend(): Resend {
    const apiKey = this.config.get<string>('RESEND_API_KEY')
    if (!apiKey) {
      throw new InternalServerErrorException('RESEND_API_KEY is not configured')
    }
    if (!this.resend) {
      this.resend = new Resend(apiKey)
    }
    return this.resend
  }

  private get fromEmail(): string {
    return this.config.get<string>('RESEND_FROM_EMAIL') || 'AtlabX <hello@atlabx.com>'
  }

  private get toEmail(): string {
    return this.config.get<string>('CONTACT_TO_EMAIL') || 'hello@atlabx.com'
  }

  private get siteUrl(): string {
    return this.config.get<string>('SITE_URL') || 'https://atlabx.com'
  }

  async sendContactBrief(payload: { name: string; email: string; message: string }) {
    const resend = getResendOrThrow(this.getResend.bind(this))
    const element = ContactBriefEmail({
      name: payload.name,
      email: payload.email,
      message: payload.message,
      siteUrl: this.siteUrl,
    })

    const [html, text] = await Promise.all([
      render(element),
      render(element, { plainText: true }),
    ])

    const { data, error } = await resend.emails.send({
      from: this.fromEmail,
      to: [this.toEmail],
      replyTo: payload.email,
      subject: `New Project Brief from ${payload.name}`,
      html,
      text,
    })

    if (error) {
      this.logger.error(`Resend contact error: ${error.message}`)
      throw new InternalServerErrorException('Unable to send brief right now. Please email hello@atlabx.com directly.')
    }

    return data
  }

  async sendPlaybookEmail(email: string) {
    const resend = getResendOrThrow(this.getResend.bind(this))
    const element = PlaybookEmail({ siteUrl: this.siteUrl })

    const [html, text] = await Promise.all([
      render(element),
      render(element, { plainText: true }),
    ])

    const { data, error } = await resend.emails.send({
      from: this.fromEmail,
      to: [email],
      replyTo: this.toEmail,
      subject: 'AtlabX Architecture Playbook & Sample Technical Scope',
      html,
      text,
    })

    if (error) {
      this.logger.error(`Resend playbook error: ${error.message}`)
      throw new InternalServerErrorException('Unable to send playbook right now. Please email hello@atlabx.com directly.')
    }

    return data
  }
}

function getResendOrThrow(getter: () => Resend): Resend {
  return getter()
}
