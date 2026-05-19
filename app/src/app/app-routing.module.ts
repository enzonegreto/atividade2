import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', loadChildren: () => import('./pages/login/login.module').then( m => m.LoginPageModule) },\n  { path: 'home', loadChildren: () => import('./pages/home/home.module').then( m => m.HomePageModule) },\n  { path: 'chamado-cadastro', loadChildren: () => import('./pages/chamado-cadastro/chamado-cadastro.module').then( m => m.ChamadoCadastroPageModule) },\n  { path: 'chamados', loadChildren: () => import('./pages/chamados/chamados.module').then( m => m.ChamadosPageModule) },\n  { path: 'chamado-detalhe/:id', loadChildren: () => import('./pages/chamado-detalhe/chamado-detalhe.module').then( m => m.ChamadoDetalhePageModule) },\n  { path: 'chamado-atualizar/:id', loadChildren: () => import('./pages/chamado-atualizar/chamado-atualizar.module').then( m => m.ChamadoAtualizarPageModule) },\n  { path: 'tecnico-cadastro', loadChildren: () => import('./pages/tecnico-cadastro/tecnico-cadastro.module').then( m => m.TecnicoCadastroPageModule) },\n  { path: 'tecnicos', loadChildren: () => import('./pages/tecnicos/tecnicos.module').then( m => m.TecnicosPageModule) },\n  { path: 'resumo', loadChildren: () => import('./pages/resumo/resumo.module').then( m => m.ResumoPageModule) },\n  { path: 'sobre', loadChildren: () => import('./pages/sobre/sobre.module').then( m => m.SobrePageModule) }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }