import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { GcdPage } from './gcd.page';

const routes: Routes = [
  {
    path: '',
    component: GcdPage
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class GcdPageRoutingModule {}
