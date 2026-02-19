import { Routes } from '@angular/router';
import { Customers } from './features/customers/customers';
import { Orders } from './features/orders/orders/orders';
import { Home } from './features/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'customers', component: Customers },
  { path: 'orders', component: Orders }
];
