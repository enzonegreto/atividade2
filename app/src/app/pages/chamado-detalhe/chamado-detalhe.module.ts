import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ChamadoDetalhePage } from './chamado-detalhe.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: ChamadoDetalhePage }])
  ],
  declarations: [ChamadoDetalhePage]
})
export class ChamadoDetalhePageModule {}