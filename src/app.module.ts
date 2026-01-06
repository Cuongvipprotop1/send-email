import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
import { AppService } from './app.service';
import { MailService } from './mail.service';
import * as path from 'path';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.gmail.com',
        port: 465,
        secure: true,
        auth: {
          user: 'laivancuong1102nd@gmail.com', // <--- Email của bạn
          pass: 'yvyj wtlr uvzr zqsh', // App Password 16 ký tự
        },
      },
      defaults: {
        from: '"My App" <your-email@gmail.com>',
      },
      template: {
        dir: path.join(process.cwd(), 'src/templates'),
        adapter: new HandlebarsAdapter(),
        options: { strict: true },
      },
    }),
  ],
  providers: [AppService, MailService],
})
export class AppModule {}
