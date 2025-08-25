import { Injectable } from '@angular/core';
import { AlertController } from '@ionic/angular';

@Injectable({
  providedIn: 'root'
})
export class AlertService {
  constructor(private alertController: AlertController) {}

  async showConfirmAlert(header: string, message: string, confirmText: string = 'Sim', cancelText: string = 'Não'): Promise<boolean> {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [
        {
          text: cancelText,
          role: 'cancel',
        },
        {
          text: confirmText,
          role: 'confirm',
        },
      ],
    });
    await alert.present();
    const { role } = await alert.onDidDismiss();
    return role === 'confirm';
  }

  async showSimpleAlert(header: string, message: string, buttonText: string = 'OK') {
    const alert = await this.alertController.create({
      header,
      message,
      buttons: [buttonText],
    });
    await alert.present();
  }
}
