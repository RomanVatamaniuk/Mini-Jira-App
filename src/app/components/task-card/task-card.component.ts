import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { Task } from '../../interfaces/task.interface';
import { inject } from '@angular/core';
import { Router } from "@angular/router";


@Component({
  selector: 'app-task-card',
  standalone: true,
  imports: [MatCardModule],
  templateUrl: './task-card.component.html',
  styleUrl: './task-card.component.css'
})
export class TaskCardComponent {
  @Input({ required: true }) task!: Task;
  private router = inject(Router);

  goToDetails() {
    this.router.navigate(['/task', this.task.id]);
  }

  get truncatedDescription(): string {
    const limit = 100;
    if (this.task.description.length > limit) {
      return this.task.description.substring(0, limit) + '...';
    }
    return this.task.description;
  }
}