import { Component, inject } from '@angular/core';
import { MatDialog, MatDialogModule, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { ColumnComponent } from '../column/column.component';
import { CreateTaskModalComponent } from '../../ui/create-task-modal/create-task-modal.component';
import { TaskService } from '../../services/task.service';
import { DragDropModule, CdkDragDrop } from '@angular/cdk/drag-drop';
import { Task } from '../../interfaces/task.interface';
import { TASK_STATUSES } from '../../interfaces/statuses.type';
import { Inject } from '@angular/core';
import { NonNullableFormBuilder } from '@angular/forms';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-board',
  standalone: true,
  imports: [ColumnComponent, MatDialogModule, MatButtonModule, DragDropModule],
  templateUrl: './board.component.html',
  styleUrl: './board.component.css',
})
export class BoardComponent {
  private dialog = inject(MatDialog);
  public taskService = inject(TaskService);

  steps = TASK_STATUSES;

  constructor() {  }

  openCreateTask(): void {
    const dialogRef = this.dialog.open(CreateTaskModalComponent, {
      width: '100%',
      maxWidth: '600px',
      panelClass: 'responsive-dialog-panel',
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.createTask(result);
      }
    });
  }

onDrop(event: CdkDragDrop<Task[]>) {
  if (event.previousContainer === event.container) {
  } else {
    const task = event.previousContainer.data[event.previousIndex];

    const newStatus = event.container.id as Task['status'];

    this.taskService.updateTaskStatus(task.id, newStatus);
  }
}
}