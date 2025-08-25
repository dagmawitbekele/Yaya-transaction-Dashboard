// src/services/transactions.ts
export interface TransactionUser {
  name: string;
  account: string;
}

export interface Transaction {
  id: string;
  sender: TransactionUser;
  receiver: TransactionUser;
  amount: number;
  amount_with_currency: string;
  currency: string;
  cause: string;
  created_at_time: number;
  is_outgoing_transfer: boolean;
  is_topup: boolean;
}

export interface TransactionsResponse {
  data: Transaction[];
  lastPage: number;
  total: number;
  perPage: number;
  incomingSum?: number;
  outgoingSum?: number;
}

export async function fetchTransactions(
  page: number = 1,
  query: string = ""
): Promise<TransactionsResponse> {
  const params = new URLSearchParams();
  params.append("p", page.toString());
  if (query) params.append("q", query);

  const response = await fetch(`http://localhost:3000/api/transactions?${params}`);
  if (!response.ok) {
    throw new Error(`Failed to fetch transactions: ${response.statusText}`);
  }

  const data: TransactionsResponse = await response.json();
  return data;
}
