import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { IonicModule } from '@ionic/angular';

import { GcdPageRoutingModule } from './gcd-routing.module';

import { GcdPage } from './gcd.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    GcdPageRoutingModule
  ],
  declarations: [GcdPage]
})
export class GcdPageModule {}
