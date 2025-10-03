import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [CommonModule, RouterOutlet,RouterModule],
  templateUrl: './accueil.component.html',
  styleUrls: ['./accueil.component.css']
})
export class AccueilComponent {
  // Infos globales
  logoPath = 'assets/images/logo.png';
  nompath = 'assets/images/azurbank-logo.png';
  bankName = 'Azur Bank';

  // Section Hero
  heroTitle = 'Bienvenue sur la plateforme de demande de chéquier';
  heroSubtitle = 'Simplifiez vos démarches bancaires avec Azur Bank.';
  heroButton = 'Faire une demande';

  // Section À propos
  aboutTitle = 'À propos d’Azur Bank';
  aboutText =
    'Azur Bank est une banque innovante qui met la technologie au service de ses clients.';

  // Section Formulaire (CTA)
  formTitle = 'Demande de chéquier en ligne';
  formText = 'Faites votre demande en toute simplicité et sécurité.';
  formButton = 'Demander maintenant';

  // Section Contact
  contactTitle = 'Contactez-nous';
  adresse = '123 Rue de la Liberté, Alger, Algérie';
  telephone = '+213 21 45 67 89';
  email = 'contact@azurbank.dz';

  // Footer
  footerText = '© 2025 Azur Bank - Tous droits réservés';
}
