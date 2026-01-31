import { Component, signal, computed, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzProgressModule } from 'ng-zorro-antd/progress';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzListModule } from 'ng-zorro-antd/list';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { NzFloatButtonModule } from 'ng-zorro-antd/float-button';

interface ProgressItem {
  id: number;
  name: string;
  progress: number;
  status: 'active' | 'success' | 'exception';
}

@Component({
  selector: 'app-task',
  imports: [
    CommonModule,
    NzProgressModule,
    NzCardModule,
    NzButtonModule,
    NzBadgeModule,
    NzIconModule,
    NzListModule,
    NzTypographyModule,
    NzFloatButtonModule,
  ],
  templateUrl: './task.html',
  styleUrl: './task.less',
})
export class Task {
  isVisible = signal(true);

  items = signal<ProgressItem[]>([
    { id: 1, name: 'Marketing_Pitch_Deck_Final.pdf', progress: 45, status: 'active' },
    { id: 2, name: 'Server_Logs_Export_2024.zip', progress: 100, status: 'success' },
    { id: 3, name: 'Brand_Assets_Pack.iso', progress: 12, status: 'active' },
  ]);

  activeCount = computed(
    () => this.items().filter((i) => i.status !== 'success' && i.status !== 'exception').length,
  );

  toggleVisibility() {
    this.isVisible.update((v) => !v);
  }

  addRandomTask() {
    const fileNames = [
      'Inventory_Report dsfsdoifsd sdifsdof sdfg sdogfs dfsdfsdfsf.xlsx',
      'Commercial_Video.mp4',
      'Legal_Brief_Draft.pdf',
      'Avatar_HighRes.png',
      'Database_Backup.sql',
      'README_Manual.md',
    ];

    const newTask: ProgressItem = {
      id: Date.now(),
      name: fileNames[Math.floor(Math.random() * fileNames.length)],
      progress: 0,
      status: 'active',
    };

    this.items.update((current) => [newTask, ...current]);

    // Ensure visibility when adding a task
    if (!this.isVisible()) {
      this.isVisible.set(true);
    }
    this.simulateProgress();
  }

  removeTask(id: number) {
    this.items.update((current) => current.filter((i) => i.id !== id));
  }

  downloadTask(item: ProgressItem) {
    console.log(`Downloading ${item.name}...`);
    // Simulated download logic would go here
  }

  resetTasks() {
    this.items.set([]);
  }

  simulateProgress() {
    const interval = setInterval(() => {
      let anyUpdate = false;

      this.items.update((tasks) =>
        tasks.map((t) => {
          if (t.status === 'success' || t.status === 'exception') return t;

          anyUpdate = true;

          // Randomly simulate an error (2% chance)
          if (Math.random() < 0.02 && t.progress > 20) {
            return { ...t, status: 'exception' };
          }

          const increment = Math.floor(Math.random() * 15) + 5;
          const newProgress = Math.min(100, t.progress + increment);
          return {
            ...t,
            progress: newProgress,
            status: newProgress === 100 ? 'success' : 'active',
          };
        }),
      );

      if (!anyUpdate || this.items().every((t) => t.status !== 'active')) {
        clearInterval(interval);
      }
    }, 800);
  }
}
