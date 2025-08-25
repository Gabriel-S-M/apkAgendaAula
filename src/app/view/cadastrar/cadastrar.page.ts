import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { AlertController, IonButton } from '@ionic/angular/standalone';
import { FormsModule } from '@angular/forms';
import { AppHeaderComponent } from 'src/app/shared/app-header.component';
import { Router } from '@angular/router';
import { ContatoService } from 'src/app/service/contato.service';
import { AlertService } from 'src/app/service/alert.service';
import { UtilService } from 'src/app/service/util.service';
import { Contato } from 'src/app/model/contato';

@Component({
  selector: 'app-cadastrar',
  templateUrl: './cadastrar.page.html',
  styleUrls: ['./cadastrar.page.scss'],
  standalone: true,
  providers: [DatePipe],
  imports: [IonicModule, CommonModule, FormsModule, AppHeaderComponent]
})
export class CadastrarPage implements OnInit {
  nome!:string;
  telefone!:string;
  dataNascimento!: string;
  genero!: string;
  maxDate: string;
  darkMode!: boolean;

  constructor(
    private alertController: AlertController, 
    private router: Router,
    private datePipe: DatePipe,
    private contatoService: ContatoService,
    private alertService: AlertService,
    private utilService: UtilService
  ) {
    let hoje = new Date();
    this.maxDate = hoje.toISOString().split('T')[0];
  }

  ngOnInit() {
    this.darkMode = this.utilService.checkAppMode();
    this.utilService.setDarkMode(this.darkMode);
  }

  onDarkModeChange(newValue: boolean) {
    this.darkMode = newValue;
    this.utilService.setDarkMode(this.darkMode);
  }

  cadastrar(){
    if(!this.utilService.validar(this.nome) || !this.utilService.validar(this.telefone)){
      console.log("Nome obrigatório")
      this.alertService.showSimpleAlert("Agenda de Contatos", "Campo Obrigatório", "Ok");
      return;
    }

    let dataFormatada: string = "";
    if (this.dataNascimento) {
      dataFormatada = this.datePipe.transform(this.dataNascimento, 'dd/MM/yyyy') ?? "";
    }

    let contato: Contato = new Contato(this.nome, this.telefone, this.genero, dataFormatada);
    this.contatoService.create(contato)
    this.alertService.showSimpleAlert("Agenda de Contatos", "Contato Cadastrado", "Ok").then(() => {
      this.router.navigate(["/home"]);
    });
  }

  // validar agora está no UtilService
    


}
