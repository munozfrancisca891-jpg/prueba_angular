import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';

interface Usuario {
  nombre: string;
  correo: string;
  usuario: string;
  password: string;
}

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  usuario: string = '';
  password: string = '';
  error: string = '';

  constructor(private router: Router) {}

  ingresar(): void {
    this.error = '';

    if (
      this.usuario.trim() === '' ||
      this.password.trim() === ''
    ) {
      this.error = 'Debe completar el usuario y la contraseña.';
      return;
    }

    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]'
    );

    const usuarioEncontrado = usuarios.find(
      (cuenta) =>
        cuenta.usuario.toLowerCase() ===
          this.usuario.trim().toLowerCase() &&
        cuenta.password === this.password
    );

    const cuentaPrueba =
      this.usuario.trim().toLowerCase() === 'cliente' &&
      this.password === '1234';

    if (!usuarioEncontrado && !cuentaPrueba) {
      this.error = 'Usuario o contraseña incorrectos.';
      return;
    }

    const usuarioActivo: Usuario = usuarioEncontrado || {
      nombre: 'Cliente',
      correo: 'cliente@viajescl.cl',
      usuario: 'cliente',
      password: '1234'
    };

    localStorage.setItem(
      'usuarioActual',
      JSON.stringify(usuarioActivo)
    );

    localStorage.setItem(
      'sesionIniciada',
      'true'
    );

    this.router.navigate(['/inicio']);
  }
}