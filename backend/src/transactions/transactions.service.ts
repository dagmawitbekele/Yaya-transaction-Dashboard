import { Injectable } from '@nestjs/common';
import { YayaAuthService } from '../common/yaya-auth.service';

@Injectable()
export class TransactionService {
  constructor(private readonly yayaAuthService: YayaAuthService) {}

  /** Search transactions by query */
  async searchTransactions(query: string, page: number = 1) {
    const endpoint = '/api/en/transaction/search';
    const payload = { query, p: page };
    return this.yayaAuthService.signedPost(endpoint, payload);
  }

  /** Get all transactions for current user */
  async getUserTransactions() {
    const endpoint = '/api/en/transaction/find-by-user';
    return this.yayaAuthService.signedGet(endpoint);
  }
}
