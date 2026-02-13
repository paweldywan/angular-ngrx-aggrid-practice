import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { UsersGridComponent } from './components/users-grid/users-grid.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, UsersGridComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('angular-practice');
}
