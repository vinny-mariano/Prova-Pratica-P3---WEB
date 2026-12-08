import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ChamadoService } from '../../services/chamadoService';
import { PrioridadeChamado, StatusChamado } from '../../models/chamadoModel';

@Component({
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  selector: 'app-chamado',
  styleUrl: './chamado.css',
  templateUrl: './chamado.html',
})
export class ChamadoComponent implements OnInit {
  chamado!: FormGroup;

  prioridades: PrioridadeChamado[] = ['Baixa', 'Média', 'Alta'];
  statusOpcoes: StatusChamado[] = ['Aberto', 'Em andamento', 'Fechado'];

  constructor(
    private fb: FormBuilder,
    private chamadoService: ChamadoService
  ) {}

  ngOnInit(): void {
    this.chamado = this.fb.group({
      titulo: ['', Validators.required],
      descricao: ['', Validators.required],
      prioridade: ['', Validators.required],
      status: ['', Validators.required]
    });
  }

  cadastrarChamado(): void {
    if (this.chamado.valid) {
      this.chamadoService.adicionarChamado(this.chamado.value);
      this.chamado.reset({
        titulo: '',
        descricao: '',
        prioridade: '',
        status: ''
      });
    } else {
      this.chamado.markAllAsTouched();
    }
  }
}