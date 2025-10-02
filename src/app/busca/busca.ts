import { Component, inject } from '@angular/core';
import { DeputadoService } from '../model/deputado-service';
import { Deputado } from '../model/deputado';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-busca',
  templateUrl: './busca.html',
  styleUrls: ['./busca.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterModule]
})
export class Busca {
  termo = new FormControl('');
  deputados: Deputado[] = [];
  resultados: Deputado[] = [];
  private ds = inject(DeputadoService);

  constructor() {
    // carrega todos os deputados da API no início
    this.ds.obterDeputados().subscribe(res => {
      this.deputados = res.dados;
      this.resultados = res.dados; // mostra todos inicialmente
    });
  }

  buscarDeputado() {
    const valor = this.termo.value?.toLowerCase().trim() || '';
    if (valor === '') {
      this.resultados = this.deputados; // se campo vazio → lista todos
    } else {
      this.resultados = this.deputados.filter(d =>
        d.nome.toLowerCase().includes(valor) || d.id.toString() === valor
      );
    }
  }
}
