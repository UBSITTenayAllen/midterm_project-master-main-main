import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { TaskPriority, TaskStatus } from '../../models/task.interface';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-form.component.html',
  styleUrls: ['./task-form.component.css']
})
export class TaskFormComponent {
  title = '';
  description = '';
  dueDate = '';
  status: TaskStatus = 'Pending';
  priority: TaskPriority = 'Medium';
  errorMessage = '';

  readonly statusOptions: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
  readonly priorityOptions: TaskPriority[] = ['Low', 'Medium', 'High'];

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  submit(): void {
    const t = this.title.trim();
    if (!t) {
      this.errorMessage = 'Title is required.';
      return;
    }
    if (!this.dueDate) {
      this.errorMessage = 'Due date is required.';
      return;
    }
    this.errorMessage = '';
    const task = this.taskService.addTask({
      title: t,
      description: this.description.trim(),
      dueDate: this.dueDate,
      status: this.status,
      priority: this.priority
    });
    this.router.navigate(['/tasks', task.id]);
  }
}
