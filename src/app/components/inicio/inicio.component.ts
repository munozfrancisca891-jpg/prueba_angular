import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { NavbarComponent } from '../navbar/navbar.component';

interface Destino {
  nombre: string;
  precio: number;
  imagen: string;
  descripcion: string;
}

interface Usuario {
  nombre: string;
  correo: string;
  usuario: string;
  password: string;
}

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule, NavbarComponent],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent implements OnInit {

  nombreUsuario: string = '';

  destinos: Destino[] = [
    {
      nombre: 'La Serena',
      precio: 89990,
      imagen: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e',
      descripcion: 'Playas, descanso y excelente clima.'
    },
    {
      nombre: 'Río de Janeiro',
      precio: 349990,
      imagen: 'https://images.unsplash.com/photo-1483729558449-99ef09a8c325',
      descripcion: 'Playas, cultura y paisajes inolvidables.'
    },
    {
      nombre: 'París',
      precio: 899990,
      imagen: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34',
      descripcion: 'Historia, arquitectura y lugares increíbles.'
    },
    {
      nombre: 'Torres del Paine',
      precio: 279990,
      imagen: 'https://images.unsplash.com/photo-1519681393784-d120267933ba',
      descripcion: 'Naturaleza, aventura y paisajes únicos.'
    },
    {
      nombre: 'Nueva York',
      precio: 799990,
      imagen: 'https://images.unsplash.com/photo-1485871981521-5b1fd3805eee',
      descripcion: 'Ciudad, compras y entretenimiento.'
    },
    {
      nombre: 'Tokio',
      precio: 1099990,
      imagen: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf',
      descripcion: 'Tecnología, cultura y gastronomía.'
    }
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    const usuarioGuardado = localStorage.getItem('usuarioActual');

    if (usuarioGuardado) {
      const usuario: Usuario = JSON.parse(usuarioGuardado);
      this.nombreUsuario = usuario.nombre;
    }
  }

  formatearPrecio(precio: number): string {
    return new Intl.NumberFormat('es-CL', {
      style: 'currency',
      currency: 'CLP',
      maximumFractionDigits: 0
    }).format(precio);
  }

  scrollDestinos(): void {
    document
      .getElementById('destinos')
      ?.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
  }

  reservar(destino: Destino): void {
    localStorage.setItem(
      'destinoSeleccionado',
      JSON.stringify(destino)
    );

    this.router.navigate(['/reserva']);
  }
}