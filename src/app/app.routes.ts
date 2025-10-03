import { Routes } from '@angular/router';
import { DashboardComponent } from './pages/dashboard/dashboard.component';
import { AccueilComponent } from './pages/accueil/accueil.component';
import { DemanderChequierComponent } from './pages/demander-chequier/demander-chequier.component';
import { LoginComponent } from './pages/login/login.component';
import { ClientsComponent } from './pages/clients/clients.component';
import { DemandesComponent } from './pages/demandes/demandes.component';
import { NotificationsComponent } from './pages/notifications/notifications.component';
import { HistoriqueComponent } from './pages/historique/historique.component';
export const routes: Routes = [
  { path: '', redirectTo: 'accueil', pathMatch: 'full' },
  { path: 'accueil', component: AccueilComponent },
  { path: 'demander-chequier', component: DemanderChequierComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'dashboard', 
    component: DashboardComponent,
  },
   { path: 'dashboard/clients', component: ClientsComponent },
   { path: 'dashboard/demandes', component: DemandesComponent },
   { path: 'dashboard/notifications', component: NotificationsComponent },
    {path : 'dashboard/historique', component :HistoriqueComponent},
  { path: '**', redirectTo: 'accueil' }
];
