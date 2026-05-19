import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ChamadoCadastroPage } from './chamado-cadastro.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: ChamadoCadastroPage }])
  ],
  declarations: [ChamadoCadastroPage]
})
export class ChamadoCadastroPageModule {}