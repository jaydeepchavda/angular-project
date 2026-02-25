import { Routes } from '@angular/router';
import { Dashboard } from './dashboard/dashboard';
import { Counter } from './counter/counter';
import { Events } from './events/events';
import { Login } from './login/login';
import { Signals } from './signals/signals';
import { Projects } from './projects/projects';
import { Contact } from './contact/contact';
import { PageNotFound } from './page-not-found/page-not-found';
import { Profile } from './profile/profile';
import { Users } from './users/users';
import { UserLC } from './user-lc/user-lc';
import { Items } from './items/items';
import { Admin } from './admin/admin';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  // routes main module0
  {
    path: 'lims/echem',
    loadChildren: () => import('./modules/echem/echem-module').then(m => m.EchemModule)
  },

  // { path: 'dashboard', component: Dashboard },
  {path:'dashboard',loadComponent:()=>import('./dashboard/dashboard').then((c)=>c.Dashboard)},
  // { path: 'counter', component: Counter },
  {path:'counter',loadComponent:()=>import('./counter/counter').then((c)=>c.Counter)},
  // { path: 'events', component: Events },
  {path:'events',loadComponent:()=>import('./events/events').then((c)=>c.Events)},
  
  // { path: 'login', component: Login },
  {path:'login',loadComponent:()=>import('./login/login').then((c)=>c.Login)},
  
  // { path: 'signals', component: Signals },
  {path:'signals',loadComponent:()=>import('./signals/signals').then((c)=>c.Signals)},
  
  // { path: 'projects', component: Projects },
  {path:'projects',loadComponent:()=>import('./projects/projects').then((c)=>c.Projects)},
  
  // { path: 'profile', component: Profile },
  {path:'profile',loadComponent:()=>import('./profile/profile').then((c)=>c.Profile)},
  
  // { path: 'contact', component: Contact },
  {path:'contact',loadComponent:()=>import('./contact/contact').then((c)=>c.Contact)},
    
  // { path: 'users/:id/:name', component: Users },
  {path:'users/:id/:name',loadComponent:()=>import('./users/users').then((c)=>c.Users)},

  // { path: 'usersLC', component: UserLC },
  {path:'usersLC',loadComponent:()=>import('./user-lc/user-lc').then((c)=>c.UserLC)},

  // { path: 'items', component: Items },
  {path:'items',loadComponent:()=>import('./items/items').then((c)=>c.Items)},

  // { path: 'admin', component: Admin },
  {path:'admin',loadComponent:()=>import('./admin/admin').then((c)=>c.Admin)},
  
  {path:'carts',loadComponent:()=>import('./carts/carts').then((c)=>c.Carts)},
  {path:'quote',loadComponent:()=>import('./quote/quote').then((c)=>c.QuotesComponent)},
  {path:'chart',loadComponent:()=>import('./chart/chart').then((c)=>c.ChartComponent)},
  {path:'todochart',loadComponent:()=>import('./todochart/todochart').then((c)=>c.Todochart)},
  {path:'incident-reports',loadComponent:()=>import('./incident-reports/incident-reports').then((c)=>c.IncidentReports)},
  
  {path: 'newLoginOrders',loadComponent:()=>import('./new-login-orders/new-login-orders').then((c)=>c.NewLoginOrders)},



  { path: '**', component: PageNotFound },
  
];
