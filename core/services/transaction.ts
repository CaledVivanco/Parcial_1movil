import { Injectable } from '@angular/core';
import { Transaction } from '../../models/transaction.model';

@Injectable({
  providedIn: 'root'
})
export class TransactionService {

  getKey(){

    const user = localStorage.getItem('moneywise_user');

    return `moneywise_transactions_${user}`;
  }

  getTransactions(): Transaction[] {

    return JSON.parse(localStorage.getItem(this.getKey()) || '[]');

  }

  saveTransactions(data: Transaction[]) {

    localStorage.setItem(this.getKey(), JSON.stringify(data));

  }

  addTransaction(transaction: Transaction) {

    const data = this.getTransactions();

    data.push(transaction);

    this.saveTransactions(data);

  }

  deleteTransaction(id: string) {

    const data = this.getTransactions().filter(t => t.id !== id);

    this.saveTransactions(data);

  }

  updateTransaction(updated: Transaction) {

    const data = this.getTransactions();

    const index = data.findIndex(t => t.id === updated.id);

    data[index] = updated;

    this.saveTransactions(data);

  }

}