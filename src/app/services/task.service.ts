import { Injectable, signal, effect, inject, computed } from '@angular/core';
import { Task } from '../interfaces/task.interface';
import { AuthService } from '../auth/services/auth.service';

@Injectable({ providedIn: 'root' })
export class TaskService {
  private authService = inject(AuthService);
  private readonly STORAGE_KEY = 'jira_tasks';
  
  private allTasksSignal = signal<Task[]>(this.loadFromStorage());

  public userTasks = computed(() => {
    const user = this.authService.currentUser();
    if (!user) return [];
    return this.allTasksSignal().filter(task => task.userId === user.email);
  });

  constructor() {
    effect(() => {
      localStorage.setItem(this.STORAGE_KEY, JSON.stringify(this.allTasksSignal()));
    });
  }

  createTask(taskData: Omit<Task, 'id' | 'createdAt' | 'userId'>): void {
    const user = this.authService.currentUser();
    if (!user) return;

    const newTask: Task = {
      ...taskData,
      userId: user.email,
      id: crypto.randomUUID(),
      createdAt: new Date()
    };
    
    this.allTasksSignal.update(tasks => [...tasks, newTask]);
  }

  getTasksByStatus(status: string): Task[] {
    return this.userTasks().filter(t => t.status === status);
  }

  private loadFromStorage(): Task[] {
    const data = localStorage.getItem(this.STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  }

updateTaskStatus(taskId: string, newStatus: Task['status']): void {
  this.allTasksSignal.update(tasks => {
    return tasks.map(task => 
      task.id === taskId ? { ...task, status: newStatus } : task
    );
  });
}

getTaskById(id: string): Task | undefined {
  return this.allTasksSignal().find(t => t.id === id);
}

updateTaskAssignee(taskId: string, newUserId: string): void {
  this.allTasksSignal.update(tasks => 
    tasks.map(task => 
      task.id === taskId ? { ...task, userId: newUserId } : task
    )
  );
}

updateTask(taskId: string, updatedData: Partial<Task>): void {
  this.allTasksSignal.update(tasks => 
    tasks.map(task => 
      task.id === taskId ? { ...task, ...updatedData } : task
    )
  );
}
deleteTask(taskId: string): void {
  this.allTasksSignal.update(tasks => tasks.filter(t => t.id !== taskId));
}
}