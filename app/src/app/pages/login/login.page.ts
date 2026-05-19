import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: false
})
export class LoginPage {
  usuario = '';
  senha = '';
  erro = '';

  constructor(private router: Router) { }

  fazerLogin() {
    if (!this.usuario.trim() || !this.senha.trim()) {
      this.erro = 'Por favor, preencha usuário e senha (ambos são obrigatórios).';
    } else {
      this.erro = '';
      this.router.navigate(['/home']);
    }
  }
}