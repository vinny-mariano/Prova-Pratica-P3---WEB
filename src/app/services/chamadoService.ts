import { Injectable } from "@angular/core";
import { Chamado } from "../models/chamadoModel";

@Injectable({
    providedIn: 'root'
})

export class ChamadoService{
    private chamados: Chamado[]=[];
    private proximoId: number = 1;

    listarChamados(): Chamado[]{
        return this.chamados;
    }

    adicionarChamado(novoChamado: Omit<Chamado, 'id'>): void{
        this.chamados.push({
      id: this.proximoId++,
      ...novoChamado
    });
  }
}
