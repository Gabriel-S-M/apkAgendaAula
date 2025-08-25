import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class UtilService {
  constructor() {}

  validar(campo: any): boolean {
    return !!campo;
  }

  checkAppMode(): boolean {
    const checkIsDarkMode = localStorage.getItem('darkModeActivated');
    return checkIsDarkMode === 'true';
  }

  setDarkMode(ativar: boolean) {
    document.body.classList.toggle('dark', ativar);
    localStorage.setItem('darkModeActivated', ativar ? 'true' : 'false');
  }
}
