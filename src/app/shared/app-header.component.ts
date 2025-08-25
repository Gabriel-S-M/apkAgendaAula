import { Component, Input, Output, EventEmitter } from '@angular/core';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-header',
  template: `
    <ion-header [translucent]="true">
      <ion-toolbar>
        <ion-title>
          Agenda de Contatos
        </ion-title>
        <ion-icon slot="end" [name]="darkMode ? 'moon' : 'sunny'" style="margin-right: 6px;"></ion-icon>
        <ion-toggle slot="end" [checked]="darkMode" (ionChange)="onToggleDarkMode()">
        </ion-toggle>
      </ion-toolbar>
    </ion-header>
  `,
  standalone: true,
  imports: [IonicModule]
})
export class AppHeaderComponent {
  @Input() darkMode: boolean = false;
  @Output() darkModeChange = new EventEmitter<boolean>();

  onToggleDarkMode() {
    this.darkModeChange.emit(!this.darkMode);
  }
}
