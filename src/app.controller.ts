import { Controller, Get } from '@nestjs/common';
import { MailService } from './mail.service';

@Controller() // mặc định root path
export class AppController {
  constructor(private readonly mailService: MailService) {}

  @Get('send-email') // path chính xác
  async sendEmail() {
    console.log('send-email route hit');
    await this.mailService.sendBulkEmailsFromCsv();
    return 'Email preview opened in browser!';
  }
}
