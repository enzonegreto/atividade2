import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { DataService, Chamado } from '../../services/data.service';

@Component({
  selector: 'app-chamado-atualizar',
  templateUrl: './chamado-atualizar.page.html',
  styleUrls: ['./chamado-atualizar.page.scss'],
  standalone: false
})
export class ChamadoAtualizarPage implements OnInit {
  chamado: Chamado | undefined;
  statusNovo = '';
  novaObservacao = '';
  erro = '';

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
        this.statusNovo = this.chamado.status;
      }
    }
  }

  salvar() {
    if (!this.chamado) return;

    if (!this.statusNovo) {
      this.erro = 'O status é obrigatório.';
      return;
    }

    this.chamado.status = this.statusNovo as any;
    
    if (this.novaObservacao.trim()) {
      const separador = this.chamado.observacao ? '\\n---\\n' : '';
      const dataHora = new Date().toLocaleString();
      this.chamado.observacao = (this.chamado.observacao || '') + separador + '[' + dataHora + '] ' + this.novaObservacao;
    }

    this.dataService.updateChamado(this.chamado);
    this.router.navigate(['/chamado-detalhe', this.chamado.id]);
  }
}