import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { DataService, Tecnico } from '../../services/data.service';

@Component({
  selector: 'app-tecnico-cadastro',
  templateUrl: './tecnico-cadastro.page.html',
  styleUrls: ['./tecnico-cadastro.page.scss'],
  standalone: false
})
export class TecnicoCadastroPage {
  tecnico: Partial<Tecnico> = {
    situacao: 'Ativo',
    especialidade: ''
  };
  erro = '';

  constructor(private dataService: DataService, private router: Router) { }

  salvar() {
    if (!this.tecnico.nome || !this.tecnico.especialidade || !this.tecnico.contato) {
      this.erro = 'Nome, Especialidade e Contato são obrigatórios.';
      return;
    }

    this.erro = '';
    const novoTecnico: Tecnico = {
      id: new Date().getTime(),
      nome: this.tecnico.nome!,
      especialidade: this.tecnico.especialidade!,
      contato: this.tecnico.contato!,
      situacao: this.tecnico.situacao as 'Ativo' | 'Inativo'
    };

    this.dataService.addTecnico(novoTecnico);
    this.router.navigate(['/tecnicos']);
  }
}