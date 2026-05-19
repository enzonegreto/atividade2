import { Component, OnInit } from '@angular/core';
import { DataService, Chamado, Tecnico } from '../../services/data.service';

@Component({
  selector: 'app-chamados',
  templateUrl: './chamados.page.html',
  styleUrls: ['./chamados.page.scss'],
  standalone: false
})
export class ChamadosPage implements OnInit {
  chamados: Chamado[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.carregarChamados();
  }

  carregarChamados() {
    this.chamados = this.dataService.getChamados();
  }

  getTecnicoNome(id: number): string {
    const tec = this.dataService.getTecnicoById(id);
    return tec ? tec.nome : 'Não atribuído';
  }

  getPrioridadeColor(prioridade: string): string {
    switch(prioridade) {
      case 'Baixa': return 'success';
      case 'Média': return 'warning';
      case 'Alta': return 'danger';
      case 'Urgente': return 'dark';
      default: return 'medium';
    }
  }

  getStatusColor(status: string): string {
    switch(status) {
      case 'Aberto': return 'primary';
      case 'Em Atendimento': return 'warning';
      case 'Concluído': return 'success';
      case 'Cancelado': return 'danger';
      default: return 'medium';
    }
  }
}