import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { TaskService } from './task.service';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule, NzCardModule, NzButtonModule, NzIconModule, NzTypographyModule],
  templateUrl: './task.html',
  styleUrl: './task.less',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Task {
  private taskService = inject(TaskService);

  addRandomTask() {
    this.taskService.addRandomTask();
  }
}
