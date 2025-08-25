import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from 'src/app/shared/app-header.component';
import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { add, trash } from 'ionicons/icons'
import { pencil, sunny, moon } from 'ionicons/icons';
import { Contato } from 'src/app/model/contato';
import { ContatoService } from 'src/app/service/contato.service';
import { AlertService } from 'src/app/service/alert.service';
import { UtilService } from 'src/app/service/util.service';

addIcons({ add: add, trash: trash, pencil: pencil, sunny: sunny, moon: moon })

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent],
})
export class HomePage {
  darkMode!: boolean;
  contatos: Contato[];
  editandoContato: Contato | null = null;
  contatoEditado: Contato | null = null;

  constructor(
    private router: Router,
    private contatoService: ContatoService,
    private alertService: AlertService,
    private utilService: UtilService
  ) {
    this.contatos = this.contatoService.contatos;
  }

  ngOnInit() {
    this.darkMode = this.utilService.checkAppMode();
    this.utilService.setDarkMode(this.darkMode);
  }

  onDarkModeChange(newValue: boolean) {
    this.darkMode = newValue;
    this.utilService.setDarkMode(this.darkMode);
  }

  async editarContato(contato: Contato) {
    const confirmed = await this.alertService.showConfirmAlert(
      'Editar contato',
      'Você deseja editar este contato?',
      'Sim',
      'Não'
    );
    if (!confirmed) return;
    this.editandoContato = contato;
    this.contatoEditado = new Contato(
      contato.nome,
      contato.telefone,
      contato.genero,
      contato.dataNascimento
    );
  }

  salvarContato() {
    if (this.editandoContato && this.contatoEditado) {
      this.contatoService.updateContato(this.editandoContato, this.contatoEditado);
      this.contatos = this.contatoService.contatos;
      this.editandoContato = null;
      this.contatoEditado = null;
    }
  }

  async removerContato(contato: Contato) {
    const confirmed = await this.alertService.showConfirmAlert(
      'Excluir contato',
      'Este contato será excluído. Tem certeza que deseja isso?',
      'Sim',
      'Não'
    );
    if (!confirmed) return;
    this.contatoService.removerContato(contato);
    this.contatos = this.contatoService.contatos;
    if (this.editandoContato === contato) {
      this.editandoContato = null;
      this.contatoEditado = null;
    }
    // Atualiza a lista local
    this.contatos = this.contatoService.contatos;
  }

  irParaCadastrar(){
    this.router.navigate(["/cadastrar"])
  }
}