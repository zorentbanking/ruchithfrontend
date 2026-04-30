import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
@Component({
  selector: 'app-create-account', 
  templateUrl: './create-account.html',
  styleUrls: ['./create-account.css'],
  standalone: false
})
export class CreateAccountComponent implements OnInit {
  accountForm!: FormGroup;
  minDeposit: number = 0;
  constructor(private fb: FormBuilder, private router: Router) { }
  ngOnInit(): void {
    this.accountForm = this.fb.group({
      accountType: ['', Validators.required],
      initialDeposit: ['', [Validators.required, Validators.min(0)]]
    });
    this.accountForm.get('accountType')?.valueChanges.subscribe(type => {
      this.updateMinDeposit(type);
    });
  }
  updateMinDeposit(type: string): void {
    switch (type) {
      case 'Savings': this.minDeposit = 500; break;
      case 'Checking': this.minDeposit = 100; break;
      case 'FixedDeposit': this.minDeposit = 1000; break;
      case 'RecurringDeposit': this.minDeposit = 100; break;
      default: this.minDeposit = 0;
    }
    this.accountForm.get('initialDeposit')?.setValidators([Validators.required, Validators.min(this.minDeposit)]);
    this.accountForm.get('initialDeposit')?.updateValueAndValidity();
  }
  onSubmit(): void {
    if (this.accountForm.valid) {
      const newAccountNumber = Math.floor(1000000000 + Math.random() * 9000000000).toString();
      this.router.navigate(['/dashboard']);
    }
  }
}
