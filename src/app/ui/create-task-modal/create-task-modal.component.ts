import { Component, inject, Inject } from '@angular/core';
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatDialogModule, MatDialogRef, MAT_DIALOG_DATA } from '@angular/material/dialog';
import { MatSelectModule } from '@angular/material/select';
import { AuthService } from '../../auth/services/auth.service';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Task } from '../../interfaces/task.interface';
import { User } from '../../auth/interfaces/user.interface';
import { TASK_STATUSES, TaskStatus } from '../../interfaces/statuses.type';

@Component({
  selector: 'app-create-task-modal',
  standalone: true,
  imports: [MatDialogModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, MatSelectModule],
  templateUrl: './create-task-modal.component.html',
  styleUrl: './create-task-modal.component.css'
})
export class CreateTaskModalComponent {
  private fb = inject(NonNullableFormBuilder);
  private dialogRef = inject(MatDialogRef<CreateTaskModalComponent>);
  private authService = inject(AuthService);

  constructor(@Inject(MAT_DIALOG_DATA) public data: { task?: Task } | null) {
    this.data = data || {};
  }

  users: User[] = [];
  statuses: string[] = TASK_STATUSES;

  taskForm = this.fb.group({
    name: ['', [Validators.required, Validators.maxLength(30)]],
    description: ['', [Validators.required]],
    estimate: [0, [Validators.required, Validators.min(1)]],
    status: this.fb.control<TaskStatus>('To Do'),
    userId: ['', [Validators.required]]
  });

  ngOnInit(): void {
  this.users = this.authService.getAllUsers();
  
  if (this.data?.task) {
    this.taskForm.patchValue(this.data.task);
  } else {
    const currentUser = this.authService.currentUser();
    if (currentUser) {
      this.taskForm.patchValue({ 
        userId: currentUser.email,
        status: 'To Do'
      });
    }
  }
}

  onCancel(): void {
    this.dialogRef.close();
  }

  onCreate(): void {
    if (this.taskForm.valid) {
      this.dialogRef.close(this.taskForm.getRawValue());
    }
  }

  onSave(): void {
    if (this.taskForm.valid) {
      this.dialogRef.close(this.taskForm.getRawValue());
    }
  }
}