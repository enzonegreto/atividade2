import { Component, OnInit } from '@angular/core';
import { DataService, Tecnico } from '../../services/data.service';

@Component({
  selector: 'app-tecnicos',
  templateUrl: './tecnicos.page.html',
  styleUrls: ['./tecnicos.page.scss'],
  standalone: false
})
export class TecnicosPage implements OnInit {
  tecnicos: Tecnico[] = [];

  constructor(private dataService: DataService) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.carregarTecnicos();
  }

  carregarTecnicos() {
    this.tecnicos = this.dataService.getTecnicos();
  }

  excluir(id: number) {
    this.dataService.deleteTecnico(id);
    this.carregarTecnicos();
  }
}