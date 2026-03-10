import { Component, OnInit } from '@angular/core';
import { TransactionService } from 'src/app/core/services/transaction';
import { Transaction } from 'src/app/models/transaction.model';

@Component({
  selector: 'app-transactions-list',
  templateUrl: './transactions-list.page.html',
  styleUrls: ['./transactions-list.page.scss'],
  standalone: false
})
export class TransactionsListPage implements OnInit {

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

  deleteTransaction(id:string){

    this.transactionService.deleteTransaction(id);

    this.loadTransactions();

  }

  getBalance(){

    return this.transactions.reduce((total, t) => {

      if(t.type === 'income'){
        return total + t.amount;
      }

      return total - t.amount;

    },0);

  }

}