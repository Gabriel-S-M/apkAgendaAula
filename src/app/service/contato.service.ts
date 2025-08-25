import { Injectable } from '@angular/core';
import { Contato } from '../model/contato';

@Injectable({
  providedIn: 'root'
})
export class ContatoService {
  public updateContato(original: Contato, atualizado: Contato): void {
    const index = this._contatos.indexOf(original);
    if (index > -1) {
      this._contatos[index] = atualizado;
    }
  }
  public removerContato(contato: Contato): void {
    const index = this._contatos.indexOf(contato);
    if (index > -1) {
      this._contatos.splice(index, 1);
    }
  }
  private _contatos: Contato[] = [];

  public get contatos(): Contato[] {
    return this._contatos;
  }

  public create (contato: Contato):void{
    this._contatos.push(contato);
  }

  constructor() { }
}