import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { DemanderChequierComponent } from './pages/demander-chequier/demander-chequier.component';
import { LoginComponent } from './pages/login/login.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { DemandesComponent } from './pages/demandes/demandes.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { HistoriqueComponent } from './pages/historique/historique.component';
import { AuthGuard } from './guards/auth.guard';   

export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'demander-chequier', component: DemanderChequierComponent },
  { path: 'login', component: LoginComponent },

  
  { 
    path: 'dashboard', 
    component: DashboardComponent,
    canActivate: [AuthGuard]       
  },
  { path: 'dashboard/clients', component: ClientsComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/demandes', component: DemandesComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/notifications', component: NotificationsComponent, canActivate: [AuthGuard] },
  { path: 'dashboard/historique', component: HistoriqueComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: 'accueil' }
];
