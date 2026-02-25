import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NewLoginOrder } from './new-login-order/new-login-order';
import { Login } from './login';

const routes: Routes = [
  {
    path: '', // Base: lims/echem/login
    component: Login
  },
  {
    path: 'new-login-order', // lims/echem/login/new-login-order
    component: NewLoginOrder
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LoginRoutingModule { }
