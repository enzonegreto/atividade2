const fs = require('fs');
const path = require('path');

const pages = [
  'login', 'home', 'chamado-cadastro', 'chamados', 'chamado-detalhe',
  'chamado-atualizar', 'tecnico-cadastro', 'tecnicos', 'resumo', 'sobre'
];

const basePath = path.join(__dirname, 'src', 'app', 'pages');

if (!fs.existsSync(basePath)) fs.mkdirSync(basePath);

let routes = [];

pages.forEach(page => {
  const pageDir = path.join(basePath, page);
  if (!fs.existsSync(pageDir)) fs.mkdirSync(pageDir);
  
  const className = page.split('-').map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('') + 'Page';
  
  // .ts
  fs.writeFileSync(path.join(pageDir, `${page}.page.ts`), `
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-${page}',
  templateUrl: './${page}.page.html',
  styleUrls: ['./${page}.page.scss'],
  standalone: false
})
export class ${className} implements OnInit {
  constructor() { }
  ngOnInit() { }
}
  `.trim());

  // .html
  fs.writeFileSync(path.join(pageDir, `${page}.page.html`), `
<ion-header>
  <ion-toolbar color="primary">
    <ion-buttons slot="start">
      <ion-back-button defaultHref="/home"></ion-back-button>
    </ion-buttons>
    <ion-title>${page}</ion-title>
  </ion-toolbar>
</ion-header>
<ion-content class="ion-padding">
  <h1>${className}</h1>
</ion-content>
  `.trim());

  // .scss
  fs.writeFileSync(path.join(pageDir, `${page}.page.scss`), ``);

  // app-routing route
  let routePath = page;
  if(page === 'chamado-detalhe' || page === 'chamado-atualizar') {
      routePath = page + '/:id';
  }
  
  routes.push(`  { path: '${routePath}', loadChildren: () => import('./pages/${page}/${page}.module').then( m => m.${className}Module) }`);

  // module
  fs.writeFileSync(path.join(pageDir, `${page}.module.ts`), `
import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { RouterModule } from '@angular/router';
import { ${className} } from './${page}.page';

@NgModule({
  imports: [
    CommonModule,
    FormsModule,
    IonicModule,
    RouterModule.forChild([{ path: '', component: ${className} }])
  ],
  declarations: [${className}]
})
export class ${className}Module {}
  `.trim());
});

// Update app-routing.module.ts
const routingPath = path.join(__dirname, 'src', 'app', 'app-routing.module.ts');
let routingContent = `
import { NgModule } from '@angular/core';
import { PreloadAllModules, RouterModule, Routes } from '@angular/router';

const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
${routes.join(',\\n')}
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, { preloadingStrategy: PreloadAllModules })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
`;
fs.writeFileSync(routingPath, routingContent.trim());
console.log('Pages generated!');
