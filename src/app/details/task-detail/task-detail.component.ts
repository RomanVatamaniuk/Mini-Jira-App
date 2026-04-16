import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TaskService } from '../../services/task.service';
import { Task } from '../../interfaces/task.interface';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../auth/services/auth.service';
import { User } from '../../auth/interfaces/user.interface';
import { MatDialog } from '@angular/material/dialog';
import { CreateTaskModalComponent } from '../../ui/create-task-modal/create-task-modal.component';
import { DeleteModalComponent } from '../../ui/delete-modal/delete-modal.component';
import { ActionButtonsComponent } from '../../components/action-buttons/action-buttons.component';
import { TASK_STATUSES, TaskStatus } from '../../interfaces/statuses.type';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatButtonModule, RouterModule, MatSelectModule, MatFormFieldModule, ActionButtonsComponent],
  templateUrl: './task-detail.component.html',
  styleUrl: './task-detail.component.css'
})
export class TaskDetailComponent implements OnInit {
  
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private taskService = inject(TaskService);
  private dialog = inject(MatDialog); 
  private authService = inject(AuthService);
  public readonly statuses = TASK_STATUSES;

  task = signal<Task | undefined>(undefined);
  users = signal<User[]>([]);
  

  ngOnInit() {
    this.users.set(this.authService.getAllUsers());
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      const foundTask = this.taskService.getTaskById(id);
      if (foundTask) {
        this.task.set(foundTask);
      } else {
        this.router.navigate(['/dashboard']);
      }
    }
  }

  onAssigneeChange(newEmail: string) {
    const currentTask = this.task();
    if (currentTask) {
      this.taskService.updateTaskAssignee(currentTask.id, newEmail);
      this.task.set({ ...currentTask, userId: newEmail });
    }
  }

  openEditDialog() {
    const dialogRef = this.dialog.open(CreateTaskModalComponent, {
      width: '100%',
      maxWidth: '600px',
      panelClass: 'responsive-dialog-panel',
      data: { task: this.task() }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.taskService.updateTask(this.task()!.id, result);
        this.task.set({ ...this.task()!, ...result });
      }
    });
  }

  onStatusChange(newStatus: TaskStatus) {
    const currentTask = this.task();
    if (currentTask) {
      this.taskService.updateTaskStatus(currentTask.id, newStatus);
      this.task.set({ ...currentTask, status: newStatus });
    }
  }

  openDeleteDialog() {
    const dialogRef = this.dialog.open(DeleteModalComponent, {
      width: '350px'
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        const currentTask = this.task();
        if (currentTask) {
          this.taskService.deleteTask(currentTask.id);
          this.router.navigate(['/dashboard']);
        }
      }
    });
  }
}