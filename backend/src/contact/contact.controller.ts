import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { MailService } from '../mail/mail.service'
import { ContactDto } from './dto/contact.dto'
import { PlaybookDto } from './dto/playbook.dto'

@Controller()
export class ContactController {
  constructor(private readonly mailService: MailService) {}

  @Post('contact')
  @HttpCode(HttpStatus.OK)
  async submitContact(@Body() dto: ContactDto) {
    const result = await this.mailService.sendContactBrief(dto)
    return { ok: true, id: result?.id }
  }

  @Post('playbook')
  @HttpCode(HttpStatus.OK)
  async requestPlaybook(@Body() dto: PlaybookDto) {
    const result = await this.mailService.sendPlaybookEmail(dto.email)
    return { ok: true, id: result?.id }
  }
}
