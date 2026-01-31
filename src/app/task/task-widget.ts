import { Component, signal, inject, ChangeDetectionStrategy, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, NavigationEnd } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { filter, map } from 'rxjs/operators';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzFloatButtonModule } from 'ng-zorro-antd/float-button';
import { TaskService, ProgressItem } from './task.service';

@Component({
  selector: 'app-task-widget',
  standalone: true,
  imports: [
    CommonModule,
    NzProgressModule,
    NzCardModule,
    NzButtonModule,
    NzBadgeModule,
    NzIconModule,
    NzListModule,
    NzFloatButtonModule,
  ],
  templateUrl: './task-widget.html',
  styleUrl: './task.less', // Reusing same styles
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskWidget {
  private taskService = inject(TaskService);
  private router = inject(Router);

  // Track the current URL using toSignal
  private currentUrl = toSignal(
    this.router.events.pipe(
      filter((event) => event instanceof NavigationEnd),
      map((event: NavigationEnd) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  isVisible = signal(false);
  items = this.taskService.items;
  activeCount = this.taskService.activeCount;

  constructor() {
    // Close popup when navigating to history
    effect(() => {
      if (this.currentUrl().includes('/history')) {
        this.isVisible.set(false);
      }
    });
  }

  toggleVisibility() {
    this.isVisible.update((v) => !v);
  }

  removeTask(id: number) {
    this.taskService.removeTask(id);
  }

  resetTasks() {
    this.taskService.resetTasks();
  }

  downloadTask(item: ProgressItem) {
    console.log(`Downloading ${item.name}...`);
  }

  goToHistory() {
    this.router.navigate(['/history']);
  }
}
