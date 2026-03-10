import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { TransactionService } from 'src/app/core/services/transaction';
import { Transaction } from 'src/app/models/transaction.model';

@Component({
  selector: 'app-transaction-form',
  templateUrl: './transaction-form.page.html',
  styleUrls: ['./transaction-form.page.scss'],
  standalone: false
})
export class TransactionFormPage {

  type: 'income' | 'expense' = 'income';
  category: 'Alimentación' | 'Transporte' | 'Vivienda' | 'Salud' | 'Ocio' | 'Salario' | 'Otros' = 'Alimentación';
  amount: number = 0;
  date: string = '';
  description: string = '';

  constructor(
    private transactionService: TransactionService,
    private router: Router
  ) {}

  saveTransaction(){

    if(!this.amount || !this.category){
      alert("Complete los campos");
      return;
    }

    const transaction: Transaction = {
      id: Date.now().toString(),
      type: this.type,
      category: this.category,
      amount: this.amount,
      date: this.date,
      description: this.description
    };

    this.transactionService.addTransaction(transaction);

    this.router.navigate(['/transactions-list']);

  }

}