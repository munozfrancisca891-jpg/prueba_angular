import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { NavbarComponent } from '../navbar/navbar.component';

interface Reserva {
  nombre: string;
  correo: string;
  telefono: string;
  destino: string;
  fecha: string;
  personas: number;
  precioPorPersona?: number;
  total?: number;
  imagen?: string;
}

interface Usuario {
  nombre: string;
  correo: string;
  usuario: string;
  password: string;
}

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [
    CommonModule,
    NavbarComponent
  ],
  templateUrl: './reservas.component.html',
  styleUrl: './reservas.component.css'
})
export class ReservasComponent implements OnInit {

  reservas: Reserva[] = [];
  claveReservas: string = '';

  ngOnInit(): void {
    const usuarioGuardado =
      localStorage.getItem('usuarioActual');

    if (!usuarioGuardado) {
      this.reservas = [];
      return;
    }

    const usuarioActual: Usuario =
      JSON.parse(usuarioGuardado);

    const correoUsuario =
      usuarioActual.correo
        .trim()
        .toLowerCase();

    this.claveReservas =
      `reservas_${correoUsuario}`;

    this.reservas = JSON.parse(
      localStorage.getItem(this.claveReservas) || '[]'
    );
  }

  formatearPrecio(precio: number = 0): string {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  }

  eliminarReserva(index: number): void {
    const confirmar = confirm(
      '¿Está seguro de eliminar esta reserva?'
    );

    if (!confirmar) {
      return;
    }

    this.reservas.splice(index, 1);

    localStorage.setItem(
      this.claveReservas,
      JSON.stringify(this.reservas)
    );
  }
}