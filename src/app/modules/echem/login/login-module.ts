import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginRoutingModule } from './login-routing-module';

// 1. Import the Component Class
import { Login } from './login'; 
import { NewLoginOrder } from './new-login-order/new-login-order';

@NgModule({
  declarations: [
    // Leave this empty! Standalone components don't go here.
  ],
  imports: [
    CommonModule,
    LoginRoutingModule,
    Login,                // 2. Add the Standalone Component here
    LoginRoutingModule // 3. Add the Child Component here if it's also standalone
  ]
})
export class LoginModule { }