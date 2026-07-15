import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';

interface Destino {
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
}

interface Reserva {
  nombre: string;
  correo: string;
  telefono: string;
  destino: string;
  fecha: string;
  personas: number;
  precioPorPersona: number;
  total: number;
  imagen: string;
}

interface Usuario {
  nombre: string;
  correo: string;
  usuario: string;
  password: string;
}

@Component({
  selector: 'app-reserva',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    NavbarComponent
  ],
  templateUrl: './reserva.component.html',
  styleUrl: './reserva.component.css'
})
export class ReservaComponent implements OnInit {

  nombre: string = '';
  correo: string = '';
  telefono: string = '';
  destino: string = '';
  fecha: string = '';
  personas: number = 1;

  precioSeleccionado: number = 0;
  imagenSeleccionada: string = '';

  fechaMinima: string = '';
  fechaMaxima: string = '2026-12-31';

  correoTocado: boolean = false;

  errorCorreo: string = '';
  errorFecha: string = '';
  error: string = '';
  mensaje: string = '';

  constructor(private router: Router) {}

  ngOnInit(): void {
    const destinoGuardado =
      localStorage.getItem('destinoSeleccionado');

    if (destinoGuardado) {
      const destinoElegido: Destino =
        JSON.parse(destinoGuardado);

      this.destino = destinoElegido.nombre;
      this.precioSeleccionado = destinoElegido.precio;
      this.imagenSeleccionada = destinoElegido.imagen;
    }

    this.fechaMinima = this.obtenerFechaActual();
  }

  obtenerFechaActual(): string {
    const hoy = new Date();

    const anio = hoy.getFullYear();

    const mes = String(
      hoy.getMonth() + 1
    ).padStart(2, '0');

    const dia = String(
      hoy.getDate()
    ).padStart(2, '0');

    return `${anio}-${mes}-${dia}`;
  }

  actualizarCorreo(valor: string): void {
    this.correo = valor.slice(0, 25);
    this.correoTocado = true;
    this.validarCorreo();
  }

  validarCorreo(): boolean {
    this.errorCorreo = '';

    if (
      !this.correoTocado &&
      this.correo.trim() === ''
    ) {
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

  soloNumerosTelefono(evento: Event): void {
    const input =
      evento.target as HTMLInputElement;

    const soloNumeros = input.value
      .replace(/[^0-9]/g, '')
      .slice(0, 9);

    input.value = soloNumeros;
    this.telefono = soloNumeros;
  }

  actualizarFecha(valor: string): void {
    this.errorFecha = '';

    if (valor === '') {
      this.fecha = '';
      return;
    }

    const anioSeleccionado =
      Number(valor.substring(0, 4));

    if (anioSeleccionado !== 2026) {
      this.fecha = '';
      this.errorFecha =
        'Solo se permiten fechas del año 2026.';
      return;
    }

    if (valor < this.fechaMinima) {
      this.fecha = '';
      this.errorFecha =
        'La fecha no puede ser anterior al día de hoy.';
      return;
    }

    if (valor > this.fechaMaxima) {
      this.fecha = '';
      this.errorFecha =
        'La fecha no puede ser posterior al 31 de diciembre de 2026.';
      return;
    }

    this.fecha = valor;
  }

  calcularTotal(): number {
    return this.precioSeleccionado * this.personas;
  }

  formatearPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  }

  guardarReserva(): void {
    this.error = '';
    this.mensaje = '';
    this.errorFecha = '';

    if (this.nombre.trim() === '') {
      this.error =
        'Debe ingresar el nombre del cliente.';
      return;
    }

    const nombreValido =
      /^[a-zA-ZáéíóúÁÉÍÓÚñÑüÜ\s]{3,18}$/;

    if (!nombreValido.test(this.nombre.trim())) {
      this.error =
        'El nombre debe tener entre 3 y 18 letras y no puede contener números.';
      return;
    }

    this.correoTocado = true;

    if (!this.validarCorreo()) {
      return;
    }

    if (this.telefono.trim() === '') {
      this.error =
        'Debe ingresar el número de teléfono.';
      return;
    }

    const telefonoValido =
      /^[0-9]{9}$/;

    if (!telefonoValido.test(this.telefono)) {
      this.error =
        'El teléfono debe contener exactamente 9 números.';
      return;
    }

    if (
      this.destino.trim() === '' ||
      this.precioSeleccionado <= 0
    ) {
      this.error =
        'Debe seleccionar un destino desde Inicio.';
      return;
    }

    if (this.fecha === '') {
      if (this.errorFecha === '') {
        this.errorFecha =
          'Debe seleccionar una fecha válida del año 2026.';
      }

      return;
    }

    if (
      this.fecha < this.fechaMinima ||
      this.fecha > this.fechaMaxima
    ) {
      this.errorFecha =
        'La fecha debe estar entre hoy y el 31 de diciembre de 2026.';
      return;
    }

    if (
      this.personas === null ||
      this.personas === undefined
    ) {
      this.error =
        'Debe ingresar la cantidad de personas.';
      return;
    }

    if (
      this.personas < 1 ||
      this.personas > 10
    ) {
      this.error =
        'La cantidad de personas debe estar entre 1 y 10.';
      return;
    }

    const usuarioGuardado =
      localStorage.getItem('usuarioActual');

    if (!usuarioGuardado) {
      this.error =
        'Debe iniciar sesión antes de realizar una reserva.';
      return;
    }

    const usuarioActual: Usuario =
      JSON.parse(usuarioGuardado);

    const identificadorUsuario =
      usuarioActual.correo
        .trim()
        .toLowerCase();

    const claveReservas =
      `reservas_${identificadorUsuario}`;

    const reserva: Reserva = {
      nombre: this.nombre.trim(),
      correo: this.correo.trim().toLowerCase(),
      telefono: this.telefono,
      destino: this.destino,
      fecha: this.fecha,
      personas: this.personas,
      precioPorPersona: this.precioSeleccionado,
      total: this.calcularTotal(),
      imagen: this.imagenSeleccionada
    };

    const reservasUsuario: Reserva[] =
      JSON.parse(
        localStorage.getItem(claveReservas) || '[]'
      );

    reservasUsuario.push(reserva);

    localStorage.setItem(
      claveReservas,
      JSON.stringify(reservasUsuario)
    );

    this.mensaje =
      'Reserva guardada correctamente. Volviendo al inicio...';

    this.nombre = '';
    this.correo = '';
    this.telefono = '';
    this.fecha = '';
    this.personas = 1;

    this.correoTocado = false;
    this.errorCorreo = '';
    this.errorFecha = '';

    localStorage.removeItem('destinoSeleccionado');

    setTimeout(() => {
      this.router.navigate(['/inicio']);
    }, 2000);
  }
}