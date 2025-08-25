import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TransactionService } from './transactions/transactions.service';
import { TransactionsController } from './transactions/transactions.controller';
import { YayaAuthService } from './common/yaya-auth.service';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [TransactionsController],
  providers: [TransactionService, YayaAuthService],
})
export class AppModule {}
