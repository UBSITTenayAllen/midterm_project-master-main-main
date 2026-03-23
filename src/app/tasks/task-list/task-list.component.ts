import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/task.interface';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-list.component.html',
  styleUrls: ['./task-list.component.css']
})
export class TaskListComponent implements OnInit {
  tasks: Task[] = [];
  searchTerm = '';

  readonly statusOptions: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

  constructor(private taskService: TaskService) {}

  ngOnInit(): void {
    this.refresh();
  }

  refresh(): void {
    this.tasks = this.taskService.getTasks();
  }

  get filteredTasks(): Task[] {
    const term = this.searchTerm.toLowerCase().trim();
    if (!term) {
      return this.tasks;
    }
    return this.tasks.filter(
      t =>
        t.title.toLowerCase().includes(term) ||
        t.description.toLowerCase().includes(term) ||
        t.status.toLowerCase().includes(term) ||
        t.priority.toLowerCase().includes(term)
    );
  }

  onStatusChange(task: Task, status: TaskStatus): void {
    this.taskService.updateTaskStatus(task.id, status);
    this.refresh();
  }

  deleteTask(task: Task): void {
    if (!confirm(`Delete task "${task.title}"?`)) {
      return;
    }
    this.taskService.deleteTask(task.id);
    this.refresh();
  }
}
