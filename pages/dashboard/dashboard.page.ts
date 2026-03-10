import { Component, OnInit } from '@angular/core';
import { TransactionService } from 'src/app/core/services/transaction';
import { Transaction } from 'src/app/models/transaction.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.page.html',
  styleUrls: ['./dashboard.page.scss'],
  standalone: false
})
export class DashboardPage implements OnInit {

  transactions: Transaction[] = [];

  constructor(private transactionService: TransactionService) {}

  ngOnInit() {
    this.loadTransactions();
  }

  ionViewWillEnter(){
    this.loadTransactions();
  }

  loadTransactions(){
    this.transactions = this.transactionService.getTransactions();
  }

  getBalance(){

    return this.transactions.reduce((total, t) => {

      if(t.type === 'income'){
        return total + t.amount;
      }

      return total - t.amount;

    },0);

  }

  getIncome(){

    return this.transactions
      .filter(t => t.type === 'income')
      .reduce((total, t) => total + t.amount, 0);

  }

  getExpenses(){

    return this.transactions
      .filter(t => t.type === 'expense')
      .reduce((total, t) => total + t.amount, 0);

  }

}