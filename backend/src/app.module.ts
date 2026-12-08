import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { ContactModule } from './contact/contact.module'
import { HealthController } from './health/health.controller'
import { MailModule } from './mail/mail.module'

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    MailModule,
    ContactModule,
  ],
  controllers: [HealthController],
})
export class AppModule {}
