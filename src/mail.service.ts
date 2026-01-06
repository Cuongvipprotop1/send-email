import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';
import * as fs from 'fs';
import * as path from 'path';
import csv from 'csv-parser'; // ✅ import default

@Injectable()
export class MailService {
  constructor(private readonly mailerService: MailerService) {}

  async sendEmail(to: string, username: string, code: string) {
    try {
      await this.mailerService.sendMail({
        to,
        subject: 'Mã xác thực từ NestJS',
        template: 'welcome',
        context: { username, code },
      });
      console.log(`✅ Email đã gửi tới ${to}`);
    } catch (err) {
      console.error(`❌ Lỗi gửi email tới ${to}:`, err.message);
    }
  }

  private delay(ms: number) {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  async sendBulkEmailsFromCsv() {
    const csvFilePath = path.join(process.cwd(), 'emails.csv');
    if (!fs.existsSync(csvFilePath)) {
      console.error('❌ File emails.csv không tồn tại ở root project!');
      return;
    }

    const results: { email: string; username: string; code: string }[] = [];

    return new Promise<void>((resolve, reject) => {
      fs.createReadStream(csvFilePath)
        .pipe(csv())
        .on('data', (data) => results.push(data))
        .on('end', async () => {
          console.log(`📊 Tổng ${results.length} email sẽ được gửi`);
          for (const [index, row] of results.entries()) {
            await this.sendEmail(row.email, row.username, row.code);
            await this.delay(1000);
            console.log(`⏱ Đã gửi ${index + 1}/${results.length}`);
          }
          console.log('🎉 Hoàn tất gửi email hàng loạt!');
          resolve();
        })
        .on('error', (err) => reject(err));
    });
  }
}
