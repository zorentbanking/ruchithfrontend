export interface Transaction {
  id: string;
  accountId: string;
  dateTime: string;
  type: 'Credit' | 'Debit';
  description: string;
  amount: number;
  runningBalance: number;
}
