import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth-guard';

const routes: Routes = [

{
path:'login',
loadChildren:()=>import('./pages/auth/login/login.module').then(m=>m.LoginPageModule)
},

{
path:'register',
loadChildren:()=>import('./pages/auth/register/register.module').then(m=>m.RegisterPageModule)
},

{
path:'dashboard',
canActivate:[AuthGuard],
loadChildren:()=>import('./pages/dashboard/dashboard.module').then(m=>m.DashboardPageModule)
},

{
path:'transactions-list',
canActivate:[AuthGuard],
loadChildren:()=>import('./pages/transactions/transactions-list/transactions-list.module').then(m=>m.TransactionsListPageModule)
},
{
  path: 'transaction-form',
  canActivate:[AuthGuard],
  loadChildren: () => import('./pages/transactions/transaction-form/transaction-form.module')
  .then(m => m.TransactionFormPageModule)
},
{
    
path:'',
redirectTo:'login',
pathMatch:'full'
}

];

@NgModule({
imports: [RouterModule.forRoot(routes)],
exports: [RouterModule]
})
export class AppRoutingModule {}