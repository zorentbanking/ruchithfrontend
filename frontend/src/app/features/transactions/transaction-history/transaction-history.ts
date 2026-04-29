import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup } from '@angular/forms';
import { Transaction } from '../../../core/models/transaction.model';
@Component({
  selector: 'app-transaction-history',
  templateUrl: './transaction-history.html',
  styleUrls: ['./transaction-history.css'],
  standalone: false
})
export class TransactionHistoryComponent implements OnInit {
  allTransactions: Transaction[] = [];
  filteredTransactions: Transaction[] = [];
  paginatedTransactions: Transaction[] = [];
  accounts = [{ id: 'All', name: 'All Accounts' }, { id: '1', name: 'Savings - 5000987654' }, { id: '2', name: 'Checking - 1000234567' }];
  filterForm!: FormGroup;
  currentPage: number = 1;
  itemsPerPage: number = 20;
  totalPages: number = 1;
  sortColumn: string = 'dateTime';
  sortAscending: boolean = false;
  constructor(private fb: FormBuilder) { }
  ngOnInit(): void {
    this.initForm();
    this.generateDummyData();
    this.filterAndSortData();
  }
  initForm(): void {
    this.filterForm = this.fb.group({
      accountId: ['All'],
      startDate: [''],
      endDate: [''],
      type: ['All'],
      minAmount: [''],
      maxAmount: [''],
      keyword: ['']
    });
  }
  generateDummyData(): void {
    const data: Transaction[] = [];
    let balance1 = 75000;
    let balance2 = 15000;
    const now = new Date();
    for (let i = 1; i <= 60; i++) {
      const isCredit = Math.random() > 0.5;
      const amount = Math.floor(Math.random() * 5000) + 100;
      const accId = Math.random() > 0.5 ? '1' : '2';
      if (accId === '1') { balance1 = isCredit ? balance1 + amount : balance1 - amount; }
      else { balance2 = isCredit ? balance2 + amount : balance2 - amount; }
      const txnDate = new Date(now);
      txnDate.setDate(now.getDate() - Math.floor(Math.random() * 60));
      data.push({
        id: 'TXN' + (10000 + i),
        accountId: accId,
        dateTime: txnDate.toISOString(),
        type: isCredit ? 'Credit' : 'Debit',
        description: isCredit ? 'Online Transfer' : 'Merchant Payment',
        amount: amount,
        runningBalance: accId === '1' ? balance1 : balance2
      });
    }
    this.allTransactions = data;
  }
  applyFilters(): void {
    this.currentPage = 1;
    this.filterAndSortData();
  }
  resetFilters(): void {
    this.filterForm.reset({ accountId: 'All', type: 'All' });
    this.applyFilters();
  }
  sortBy(column: string): void {
    if (this.sortColumn === column) {
      this.sortAscending = !this.sortAscending;
    } else {
      this.sortColumn = column;
      this.sortAscending = true;
    }
    this.filterAndSortData();
  }
  filterAndSortData(): void {
    const filters = this.filterForm.value;
    let filtered = this.allTransactions.filter(t => {
      let match = true;
      if (filters.accountId !== 'All' && t.accountId !== filters.accountId) match = false;
      if (filters.type !== 'All' && t.type !== filters.type) match = false;
      if (filters.minAmount !== null && filters.minAmount !== '' && t.amount < filters.minAmount) match = false;
      if (filters.maxAmount !== null && filters.maxAmount !== '' && t.amount > filters.maxAmount) match = false;
      if (filters.keyword && !t.description.toLowerCase().includes(filters.keyword.toLowerCase())) match = false;
      if (filters.startDate && new Date(t.dateTime) < new Date(filters.startDate)) match = false;
      if (filters.endDate && new Date(t.dateTime) > new Date(filters.endDate + 'T23:59:59')) match = false;
      return match;
    });
    filtered.sort((a, b) => {
      let valA = a[this.sortColumn as keyof Transaction];
      let valB = b[this.sortColumn as keyof Transaction];
      if (valA < valB) return this.sortAscending ? -1 : 1;
      if (valA > valB) return this.sortAscending ? 1 : -1;
      return 0;
    });
    this.filteredTransactions = filtered;
    this.totalPages = Math.ceil(this.filteredTransactions.length / this.itemsPerPage) || 1;
    this.updatePagination();
  }
  updatePagination(): void {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    this.paginatedTransactions = this.filteredTransactions.slice(startIndex, startIndex + this.itemsPerPage);
  }
  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.updatePagination();
    }
  }
  prevPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.updatePagination();
    }
  }
}
