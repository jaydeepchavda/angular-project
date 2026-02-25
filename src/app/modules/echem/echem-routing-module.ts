import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  {
    path: '', // Matches: lims/echem (default)
    redirectTo: 'login',
    pathMatch: 'full'
  },
  {
    path: 'login', // Matches: lims/echem/login
    loadChildren: () => import('./login/login-module').then(m => m.LoginModule)
  }  
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EchemRoutingModule {
  
 }


