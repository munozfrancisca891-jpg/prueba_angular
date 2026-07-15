import { Routes } from '@angular/router';
import { BienvenidaComponent } from './components/bienvenida/bienvenida.component';
import { LoginComponent } from './components/login/login.component';
import { RegistroComponent } from './components/registro/registro.component';
import { InicioComponent } from './components/inicio/inicio.component';
import { ReservaComponent } from './components/reserva/reserva.component';
import { ReservasComponent } from './components/reservas/reservas.component';
import { AboutComponent } from './components/about/about.component';

export const routes: Routes = [
  { path: '', component: BienvenidaComponent },
  { path: 'login', component: LoginComponent },
  { path: 'registro', component: RegistroComponent },
  { path: 'inicio', component: InicioComponent },
  { path: 'reserva', component: ReservaComponent },
  { path: 'reservas', component: ReservasComponent },
  { path: 'about', component: AboutComponent },
  { path: '**', redirectTo: '' }
];