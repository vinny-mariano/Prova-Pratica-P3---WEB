import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Chamado, PrioridadeChamado } from '../../models/chamadoModel';
import { ChamadoService } from '../../services/chamadoService';

@Component({
  selector: 'app-lista-chamado',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './lista-chamado.html',
  styleUrl: './lista-chamado.css'
})
export class ListaChamado implements OnInit {
  chamados: Chamado[] = [];

  constructor(private chamadoService: ChamadoService) {}

  ngOnInit(): void {
    this.chamados = this.chamadoService.listarChamados();
  }

  obterClassePrioridade(prioridade: PrioridadeChamado): string {
    switch (prioridade) {
      case 'Alta':
        return 'prioridade-alta';
      case 'Média':
        return 'prioridade-media';
      case 'Baixa':
        return 'prioridade-baixa';
      default:
        return '';
    }
  }
}