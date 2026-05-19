import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService, Chamado } from '../../services/data.service';

@Component({
  selector: 'app-chamado-detalhe',
  templateUrl: './chamado-detalhe.page.html',
  styleUrls: ['./chamado-detalhe.page.scss'],
  standalone: false
})
export class ChamadoDetalhePage implements OnInit {
  chamado: Chamado | undefined;
  tecnicoNome = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private dataService: DataService
  ) { }

  ngOnInit() { }

  ionViewWillEnter() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.chamado = this.dataService.getChamadoById(Number(idParam));
      if (this.chamado) {
        const tec = this.dataService.getTecnicoById(this.chamado.tecnicoId);
        this.tecnicoNome = tec ? tec.nome : 'Não encontrado';
      }
    }
  }

  atualizarStatus() {
    if (this.chamado) {
      this.router.navigate(['/chamado-atualizar', this.chamado.id]);
    }
  }
}