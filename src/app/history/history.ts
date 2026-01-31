import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { AgGridAngular } from 'ag-grid-angular';
import { ColDef } from 'ag-grid-community';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTypographyModule } from 'ng-zorro-antd/typography';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { TaskService, ProgressItem } from '../task/task.service';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    AgGridAngular,
    NzCardModule,
    NzButtonModule,
    NzIconModule,
    NzTypographyModule,
    NzTagModule,
  ],
  templateUrl: './history.html',
  styleUrl: './history.less',
})
export class History {
  private taskService = inject(TaskService);

  rowData = this.taskService.items;

  columnDefs: ColDef<ProgressItem>[] = [
    { field: 'id', headerName: 'ID', width: 120 },
    { field: 'name', headerName: 'File Name', flex: 1, minWidth: 200 },
    {
      field: 'progress',
      headerName: 'Progress',
      width: 150,
      valueFormatter: (params) => `${params.value}%`,
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 150,
      cellRenderer: (params: any) => {
        const status = params.value;
        let color = 'blue';
        if (status === 'success') color = 'success';
        if (status === 'exception') color = 'error';
        return `<span class="ant-tag ant-tag-${color}">${status.toUpperCase()}</span>`;
      },
    },
    {
      headerName: 'Actions',
      width: 120,
      cellRenderer: (params: any) => {
        return `<button class="ant-btn ant-btn-text ant-btn-sm" onclick="window.removeTask(${params.data.id})">
          <span nz-icon nzType="delete"></span>
        </button>`;
      },
    },
  ];

  constructor() {
    // Expose removeTask to window for the cell renderer (hacky but quick for demo)
    (window as any).removeTask = (id: number) => {
      this.taskService.removeTask(id);
    };
  }
}
