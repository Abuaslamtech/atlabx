import { Transform } from 'class-transformer'
import { IsEmail } from 'class-validator'

export class PlaybookDto {
  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsEmail({}, { message: 'Please provide a valid work email address.' })
  email!: string
}
