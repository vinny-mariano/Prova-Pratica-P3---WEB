import { Component } from '@angular/core';
import { ChamadoComponent } from './components/chamado/chamado';
import { ListaChamado } from './components/lista-chamado/lista-chamado';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [ChamadoComponent, ListaChamado],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}