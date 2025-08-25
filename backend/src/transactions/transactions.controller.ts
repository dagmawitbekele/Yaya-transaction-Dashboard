import { Controller, Get, Query } from '@nestjs/common';
import { TransactionService } from './transactions.service';

@Controller('api/transactions')
export class TransactionsController {
  constructor(private readonly svc: TransactionService) {}

  @Get()
  async list(@Query('p') p?: string, @Query('q') q?: string) {
    const page = Math.max(parseInt(p || '1', 10) || 1, 1);

    if (q && q.trim().length > 0) {
      return this.svc.searchTransactions(q.trim(), page);
    }

    return this.svc.getUserTransactions();
  }
}
