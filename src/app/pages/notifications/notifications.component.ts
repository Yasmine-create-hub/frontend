import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-notifications',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
  <div class="min-h-screen bg-[#F1F5F9] dark:bg-[#0F172A] p-8 font-sans">
    
    <!-- Header -->
    <div class="flex items-center justify-between mb-6 bg-gradient-to-r from-blue-900 via-blue-800 to-gray-900 p-4 rounded-xl shadow-lg">
      <div class="flex items-center gap-4">
        <button routerLink="/dashboard" class="p-2 rounded-full hover:bg-blue-700 transition transform hover:scale-110">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <h1 class="text-white text-2xl font-bold">Notifications</h1>
        <span class="ml-2 bg-blue-600 text-white px-2 py-1 rounded-full text-sm font-semibold shadow">{{ notifications.length }}</span>
      </div>
      <img src="assets/images/logo.png" alt="Banquier Avatar" class="w-10 h-10 rounded-full border-2 border-blue-500 shadow-md"/>
    </div>

    <!-- Table Notifications -->
    <div class="bg-white/90 dark:bg-gray-800 rounded-xl shadow-xl p-6">
      <table class="w-full text-left border-collapse text-gray-700 dark:text-gray-200">
        <thead>
          <tr class="bg-gray-100 dark:bg-gray-700 uppercase text-sm tracking-wider">
            <th class="p-3">Message</th>
            <th class="p-3">Date</th>
            <th class="p-3">Client</th>
            <th class="p-3">Demande</th>
            <th class="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr *ngFor="let notif of notifications" class="border-b hover:bg-blue-50 dark:hover:bg-gray-600 transition-all duration-300">
            <td class="p-3 font-medium">{{ notif.message }}</td>
            <td class="p-3">{{ notif.date }}</td>
            <td class="p-3">{{ notif.id_client }}</td>
            <td class="p-3">{{ notif.id_demande }}</td>
            <td class="p-3 flex gap-2">
              <button class="px-3 py-1 bg-gradient-to-r from-blue-500 to-blue-700 text-white rounded-lg shadow hover:scale-105 transition">Voir</button>
              <button class="px-3 py-1 bg-white text-gray-700 border border-gray-300 rounded-lg shadow hover:scale-105 transition">Supprimer</button>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

  </div>
  `
})
export class NotificationsComponent {
  notifications = [
    { id_notification: 1, message: 'Demande validée', date: '2025-09-29', id_client: 'Yasmine Rezkallah', id_demande: 'D001' },
    { id_notification: 2, message: 'Demande refusée', date: '2025-09-28', id_client: 'Ali Bensaid', id_demande: 'D002' },
    { id_notification: 3, message: 'Nouveau message reçu', date: '2025-09-27', id_client: 'Sofia Hamdi', id_demande: 'D003' },
  ];
}
