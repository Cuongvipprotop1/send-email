import { Injectable, OnModuleInit } from '@nestjs/common';
import { MailService } from './mail.service';

@Injectable()
export class AppService implements OnModuleInit {
  constructor(private readonly mailService: MailService) {}

  async onModuleInit() {
    console.log('Bắt đầu gửi email hàng loạt từ CSV...');
    await this.mailService.sendBulkEmailsFromCsv();
    console.log('Hoàn tất gửi email hàng loạt!');
  }
}
