import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskPriority, TaskStatus } from '../../models/task.interface';

@Component({
  selector: 'app-task-detail',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-detail.component.html',
  styleUrls: ['./task-detail.component.css']
})
export class TaskDetailComponent implements OnInit {
  task: Task | undefined;
  saved = false;
  errorMessage = '';
  isEditing = false;

  readonly statusOptions: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];
  readonly priorityOptions: TaskPriority[] = ['Low', 'Medium', 'High'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.loadTask();
  }

  private loadTask(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.task = this.taskService.getTaskById(Number(id));
    }
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }

  setStatus(status: TaskStatus): void {
    if (!this.task) {
      return;
    }
    this.taskService.updateTaskStatus(this.task.id, status);
    this.loadTask();
  }

  save(): void {
    if (!this.task) {
      this.errorMessage = 'Task not found. Cannot save changes.';
      return;
    }
    this.taskService.updateTask(this.task);
    this.saved = true;
    this.errorMessage = '';
    this.isEditing = false;
    setTimeout(() => {
      this.saved = false;
    }, 2500);
  }

  startEdit(): void {
    if (!this.task) {
      this.errorMessage = 'Task not found. Cannot edit.';
      return;
    }
    this.errorMessage = '';
    this.isEditing = true;
  }

  deleteTask(): void {
    if (!this.task) {
      return;
    }
    if (!confirm(`Delete task "${this.task.title}"?`)) {
      return;
    }
    this.taskService.deleteTask(this.task.id);
    this.router.navigate(['/tasks']);
  }
}
