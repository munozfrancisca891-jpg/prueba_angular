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
  selector: 'app-registro',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './registro.component.html',
  styleUrl: './registro.component.css'
})
export class RegistroComponent {

  nombre: string = '';
  correo: string = '';
  usuario: string = '';
  password: string = '';
  confirmarPassword: string = '';

  correoTocado: boolean = false;
  passwordTocada: boolean = false;
  confirmarPasswordTocada: boolean = false;

  errorCorreo: string = '';
  errorPassword: string = '';
  errorConfirmarPassword: string = '';
  error: string = '';

  constructor(private router: Router) {}

  formularioCompleto(): boolean {
    return (
      this.nombre.trim() !== '' &&
      this.correo.trim() !== '' &&
      this.usuario.trim() !== '' &&
      this.password !== '' &&
      this.confirmarPassword !== ''
    );
  }

  actualizarCorreo(valor: string): void {
    this.correo = valor.slice(0, 25);
    this.correoTocado = true;
    this.validarCorreo();
  }

  validarCorreo(): boolean {
    this.errorCorreo = '';

    if (!this.correoTocado && this.correo.trim() === '') {
      return false;
    }

    if (this.correo.trim() === '') {
      this.errorCorreo =
        'Debe ingresar el correo electrónico.';
      return false;
    }

    const correoValido =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoValido.test(this.correo.trim())) {
      this.errorCorreo =
        'El correo debe incluir @ y un dominio válido. Ejemplo: nombre@correo.com.';
      return false;
    }

    return true;
  }

  actualizarPassword(valor: string): void {
    this.password = valor.slice(0, 16);
    this.passwordTocada = true;
    this.validarPassword();

    if (this.confirmarPasswordTocada) {
      this.validarConfirmarPassword();
    }
  }

  validarPassword(): boolean {
    this.errorPassword = '';

    if (!this.passwordTocada && this.password === '') {
      return false;
    }

    if (this.password === '') {
      this.errorPassword =
        'Debe ingresar una contraseña.';
      return false;
    }

    const passwordValida =
      /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,16}$/;

    if (!passwordValida.test(this.password)) {
      this.errorPassword =
        'La contraseña debe tener entre 6 y 16 caracteres e incluir al menos una letra y un número.';
      return false;
    }

    return true;
  }

  actualizarConfirmarPassword(valor: string): void {
    this.confirmarPassword = valor.slice(0, 16);
    this.confirmarPasswordTocada = true;
    this.validarConfirmarPassword();
  }

  validarConfirmarPassword(): boolean {
    this.errorConfirmarPassword = '';

    if (
      !this.confirmarPasswordTocada &&
      this.confirmarPassword === ''
    ) {
      return false;
    }

    if (this.confirmarPassword === '') {
      this.errorConfirmarPassword =
        'Debe confirmar la contraseña.';
      return false;
    }

    if (this.password !== this.confirmarPassword) {
      this.errorConfirmarPassword =
        'Las contraseñas no coinciden.';
      return false;
    }

    return true;
  }

  registrar(): void {
    this.error = '';

    if (!this.formularioCompleto()) {
      this.error =
        'Debe completar todos los campos.';
      return;
    }

    const nombreValido =
      /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,18}$/;

    if (!nombreValido.test(this.nombre.trim())) {
      this.error =
        'El nombre debe contener entre 3 y 18 letras.';
      return;
    }

    this.correoTocado = true;

    if (!this.validarCorreo()) {
      return;
    }

    const usuarioValido =
      /^[a-zA-Z0-9._-]{4,18}$/;

    if (!usuarioValido.test(this.usuario.trim())) {
      this.error =
        'El usuario debe tener entre 4 y 18 caracteres y no puede contener espacios.';
      return;
    }

    this.passwordTocada = true;

    if (!this.validarPassword()) {
      return;
    }

    this.confirmarPasswordTocada = true;

    if (!this.validarConfirmarPassword()) {
      return;
    }

    const usuarios: Usuario[] = JSON.parse(
      localStorage.getItem('usuarios') || '[]'
    );

    const usuarioExiste = usuarios.some(
      (cuenta) =>
        cuenta.usuario.toLowerCase() ===
        this.usuario.trim().toLowerCase()
    );

    if (usuarioExiste) {
      this.error =
        'Ese nombre de usuario ya está registrado.';
      return;
    }

    const correoExiste = usuarios.some(
      (cuenta) =>
        cuenta.correo.toLowerCase() ===
        this.correo.trim().toLowerCase()
    );

    if (correoExiste) {
      this.error =
        'Ese correo electrónico ya está registrado.';
      return;
    }

    const nuevoUsuario: Usuario = {
      nombre: this.nombre.trim(),
      correo: this.correo.trim().toLowerCase(),
      usuario: this.usuario.trim().toLowerCase(),
      password: this.password
    };

    usuarios.push(nuevoUsuario);

    localStorage.setItem(
      'usuarios',
      JSON.stringify(usuarios)
    );

    localStorage.setItem(
      'usuarioActual',
      JSON.stringify(nuevoUsuario)
    );

    localStorage.setItem(
      'sesionIniciada',
      'true'
    );

    this.router.navigate(['/inicio']);
  }
}