import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TransactionsListPage } from './transactions-list.page';

describe('TransactionsListPage', () => {
  let component: TransactionsListPage;
  let fixture: ComponentFixture<TransactionsListPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(TransactionsListPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
