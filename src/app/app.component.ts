import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent } from './layout/header/header.component';
import { ToastModule } from 'primeng/toast';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, HeaderComponent, ToastModule],
  templateUrl: './app.component.html',
  styles: [`
    .app-main-content {
      height: calc(100vh - 64px);
      overflow: hidden;
      box-sizing: border-box;
    }
  `]
})
export class AppComponent {
  title = 'kanban-pge';
}
