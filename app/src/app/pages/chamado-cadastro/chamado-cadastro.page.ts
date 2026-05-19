import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DataService, Chamado, Tecnico } from '../../services/data.service';

@Component({
  selector: 'app-chamado-cadastro',
  templateUrl: './chamado-cadastro.page.html',
  styleUrls: ['./chamado-cadastro.page.scss'],
  standalone: false
})
export class ChamadoCadastroPage implements OnInit {
  chamado: Partial<Chamado> = {
    prioridade: 'Baixa',
    status: 'Aberto'
  };
  tecnicos: Tecnico[] = [];
  erro = '';

  constructor(private dataService: DataService, private router: Router) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.tecnicos = this.dataService.getTecnicos().filter(t => t.situacao === 'Ativo');
  }

  salvar() {
    if (!this.chamado.solicitante || !this.chamado.titulo || !this.chamado.descricao || !this.chamado.prioridade || !this.chamado.tecnicoId) {
      this.erro = 'Solicitante, Título, Descrição, Prioridade e Técnico Responsável são obrigatórios.';
      return;
    }

    this.erro = '';
    const novoChamado: Chamado = {
      id: new Date().getTime(),
      solicitante: this.chamado.solicitante,
      setor: this.chamado.setor || '',
      titulo: this.chamado.titulo,
      descricao: this.chamado.descricao,
      prioridade: this.chamado.prioridade as any,
      dataAbertura: new Date().toISOString(),
      tecnicoId: Number(this.chamado.tecnicoId),
      status: 'Aberto',
      observacao: this.chamado.observacao || ''
    };

    this.dataService.addChamado(novoChamado);
    this.router.navigate(['/chamados']);
  }
}