import { Component, OnInit } from '@angular/core';
import { DataService } from '../../services/data.service';

@Component({
  selector: 'app-resumo',
  templateUrl: './resumo.page.html',
  styleUrls: ['./resumo.page.scss'],
  standalone: false
})
export class ResumoPage implements OnInit {
  stats: any = { total: 0, porStatus: {}, porPrioridade: {} };

  constructor(private dataService: DataService) { }

  ngOnInit() { }

  ionViewWillEnter() {
    this.stats = this.dataService.getResumoChamados();
  }
}