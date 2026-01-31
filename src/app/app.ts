import { Component, signal } from '@angular/core';
import { Task } from './task/task';

@Component({
  selector: 'app-root',
  imports: [Task],
  templateUrl: './app.html',
  styleUrl: './app.less',
})
export class App {
  protected readonly title = signal('download-progress');
}
