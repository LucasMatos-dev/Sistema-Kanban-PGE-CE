import { Routes } from '@angular/router';
import { KanbanBoardComponent } from './features/kanban-board/kanban-board.component';

export const routes: Routes = [
  { path: '', component: KanbanBoardComponent, pathMatch: 'full' },
  { path: '**', redirectTo: '' }
];
