import { Injectable } from '@angular/core';

export interface Tecnico {
  id: number;
  nome: string;
  especialidade: string;
  contato: string;
  situacao: 'Ativo' | 'Inativo';
}

export interface Chamado {
  id: number;
  solicitante: string;
  setor: string;
  titulo: string;
  descricao: string;
  prioridade: 'Baixa' | 'Média' | 'Alta' | 'Urgente';
  dataAbertura: string;
  tecnicoId: number;
  status: 'Aberto' | 'Em Atendimento' | 'Concluído' | 'Cancelado';
  observacao?: string;
}

@Injectable({
  providedIn: 'root'
})
export class DataService {
  private tecnicos: Tecnico[] = [];
  private chamados: Chamado[] = [];

  constructor() {}

  // --- TÉCNICOS ---
  getTecnicos(): Tecnico[] {
    return this.tecnicos;
  }

  getTecnicoById(id: number): Tecnico | undefined {
    return this.tecnicos.find(t => t.id === id);
  }

  addTecnico(tecnico: Tecnico) {
    this.tecnicos.push(tecnico);
  }

  updateTecnico(tecnico: Tecnico) {
    const index = this.tecnicos.findIndex(t => t.id === tecnico.id);
    if (index > -1) {
      this.tecnicos[index] = tecnico;
    }
  }

  deleteTecnico(id: number) {
    this.tecnicos = this.tecnicos.filter(t => t.id !== id);
  }

  // --- CHAMADOS ---
  getChamados(): Chamado[] {
    return this.chamados;
  }

  getChamadoById(id: number): Chamado | undefined {
    return this.chamados.find(c => c.id === id);
  }

  addChamado(chamado: Chamado) {
    this.chamados.push(chamado);
  }

  updateChamado(chamado: Chamado) {
    const index = this.chamados.findIndex(c => c.id === chamado.id);
    if (index > -1) {
      this.chamados[index] = chamado;
    }
  }

  deleteChamado(id: number) {
    this.chamados = this.chamados.filter(c => c.id !== id);
  }

  // --- ESTATÍSTICAS ---
  getResumoChamados() {
    const total = this.chamados.length;
    const porStatus = {
      aberto: this.chamados.filter(c => c.status === 'Aberto').length,
      emAtendimento: this.chamados.filter(c => c.status === 'Em Atendimento').length,
      concluido: this.chamados.filter(c => c.status === 'Concluído').length,
      cancelado: this.chamados.filter(c => c.status === 'Cancelado').length
    };
    const porPrioridade = {
      baixa: this.chamados.filter(c => c.prioridade === 'Baixa').length,
      media: this.chamados.filter(c => c.prioridade === 'Média').length,
      alta: this.chamados.filter(c => c.prioridade === 'Alta').length,
      urgente: this.chamados.filter(c => c.prioridade === 'Urgente').length
    };
    
    return { total, porStatus, porPrioridade };
  }
}
