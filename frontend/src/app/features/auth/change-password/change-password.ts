import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; 
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-change-password',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule], 
  templateUrl: './change-password.html',
  styleUrls: ['./change-password.css']
})
export class ChangePasswordComponent {
  newPassword = '';
  confirmPassword = '';

  onChangePassword() {
    if (this.newPassword === this.confirmPassword) {
      console.log('Password changed successfully');
    } else {
      alert('Passwords do not match');
    }
  }
}
