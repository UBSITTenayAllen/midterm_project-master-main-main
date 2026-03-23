import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-info',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './task-info.component.html',
  styleUrls: ['./task-info.component.css']
})
export class TaskInfoComponent implements OnInit {
  task: Task | undefined;
  readonly statusOptions: TaskStatus[] = ['Pending', 'In Progress', 'Completed'];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {}

  ngOnInit(): void {
    this.loadTask();
  }

  private loadTask(): void {
    const id = this.route.parent?.snapshot.paramMap.get('id');
    if (id) {
      this.task = this.taskService.getTaskById(Number(id));
    }
  }

  setStatus(status: TaskStatus): void {
    if (!this.task) return;
    this.taskService.updateTaskStatus(this.task.id, status);
    this.loadTask();
  }

  deleteTask(): void {
    if (!this.task) return;
    if (!confirm(`Delete task "${this.task.title}"?`)) return;
    this.taskService.deleteTask(this.task.id);
    this.router.navigate(['/tasks']);
  }

  goBack(): void {
    this.router.navigate(['/tasks']);
  }
}
