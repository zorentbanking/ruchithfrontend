import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { Account, AccountType } from '../../../core/models/account.model';
@Component({
  selector: 'app-transfer',
  templateUrl: './transfer.html',
  styleUrls: ['./transfer.css'],
  standalone: false
})
export class TransferComponent implements OnInit {
  transferForm!: FormGroup;
  myAccounts: Account[] = [];
  selectedAccountBalance: number = 0;
  constructor(private fb: FormBuilder, private router: Router) { }
  ngOnInit(): void {
    this.loadMyAccounts();
    this.transferForm = this.fb.group({
      fromAccount: ['', Validators.required],
      toAccount: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      amount: ['', [Validators.required, Validators.min(1)]]
    });
    this.transferForm.get('fromAccount')?.valueChanges.subscribe(accountId => {
      const account = this.myAccounts.find(a => a.id.toString() === accountId);
      if (account) {
        this.selectedAccountBalance = account.balance;
        this.transferForm.get('amount')?.setValidators([Validators.required, Validators.min(1), Validators.max(account.balance)]);
        this.transferForm.get('amount')?.updateValueAndValidity();
      }
    });
  }
  loadMyAccounts(): void {
    this.myAccounts = [
      { id: 1, accountNumber: '1000234567', accountType: AccountType.Checking, balance: 1250.50, status: 'Active', dateOpened: '2026-01-10' },
      { id: 2, accountNumber: '5000987654', accountType: AccountType.Savings, balance: 45200.75, status: 'Active', dateOpened: '2026-02-15' }
    ];
  }
  onSubmit(): void {
    if (this.transferForm.valid) {
      this.router.navigate(['/dashboard']);
    }
  }
}
