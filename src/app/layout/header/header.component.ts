import { Component } from '@angular/core';
import { UrgentTasksBadgeComponent } from '../../shared/components/urgent-tasks-badge/urgent-tasks-badge.component';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [UrgentTasksBadgeComponent],
  template: `
    <header class="pge-header">
      <div class="logo-container">
        <img src="logo-pge.jpg" alt="Logo PGE-CE" class="logo-img" />
        <div class="logo-text">
          <h1>Kanban</h1>
          <span class="brand">PGE</span>
        </div>
      </div>
      <div class="actions-container">
        <app-urgent-tasks-badge></app-urgent-tasks-badge>
      </div>
    </header>
  `,
  styles: [`
    .pge-header {
      background: linear-gradient(135deg, #026d30 0%, #038C3E 50%, #04a849 100%);
      color: white;
      height: 64px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 2rem;
      box-shadow: 0 2px 12px rgba(3, 140, 62, 0.3);
      position: relative;
      z-index: 100;
    }

    .logo-container {
      display: flex;
      align-items: center;
      gap: 0.75rem;
    }
    
    .logo-img {
      height: 42px;
      width: 42px;
      object-fit: cover;
      border-radius: 8px;
      border: 2px solid rgba(255, 255, 255, 0.3);
    }

    .logo-text {
      display: flex;
      align-items: baseline;
      gap: 0.5rem;
      
      h1 {
        margin: 0;
        font-size: 1.35rem;
        font-weight: 700;
        letter-spacing: -0.3px;
      }
      
      .brand {
        font-size: 0.8rem;
        font-weight: 600;
        background: rgba(255, 255, 255, 0.2);
        padding: 2px 8px;
        border-radius: 4px;
        letter-spacing: 1.5px;
      }
    }
  `]
})
export class HeaderComponent {}
