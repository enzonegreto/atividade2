import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ChamadoAtualizarPage } from './chamado-atualizar.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: ChamadoAtualizarPage }])
  ],
  declarations: [ChamadoAtualizarPage]
})
export class ChamadoAtualizarPageModule {}