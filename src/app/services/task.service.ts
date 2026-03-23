import { Injectable } from '@angular/core';
import { Task, TaskPriority, TaskStatus } from '../models/task.interface';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  private nextId = 4;
  private tasks: Task[] = [
    {
      id: 1,
      title: 'Review midterm requirements',
      description: 'Read the rubric and confirm all core features are implemented.',
      dueDate: '2025-03-28',
      status: 'In Progress',
      priority: 'High'
    },
    {
      id: 2,
      title: 'Write unit tests',
      description: 'Add tests for task service and list component.',
      dueDate: '2025-03-30',
      status: 'Pending',
      priority: 'Medium'
    },
    {
      id: 3,
      title: 'Prepare demo',
      description: 'Record a short walkthrough of the task app.',
      dueDate: '2025-04-02',
      status: 'Pending',
      priority: 'Low'
    }
  ];

  getTasks(): Task[] {
    return [...this.tasks];
  }

  getTaskById(id: number): Task | undefined {
    return this.tasks.find(t => t.id === id);
  }

  addTask(partial: {
    title: string;
    description: string;
    dueDate: string;
    status: TaskStatus;
    priority: TaskPriority;
  }): Task {
    const task: Task = {
      id: this.nextId++,
      ...partial
    };
    this.tasks.push(task);
    return task;
  }

  updateTask(updated: Task): void {
    const index = this.tasks.findIndex(t => t.id === updated.id);
    if (index !== -1) {
      this.tasks[index] = { ...updated };
    }
  }

  updateTaskStatus(id: number, status: TaskStatus): void {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
      task.status = status;
    }
  }

  deleteTask(id: number): void {
    this.tasks = this.tasks.filter(t => t.id !== id);
  }
}
