import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TaskService } from '../../services/task.service';
import { Task, TaskPriority, TaskStatus } from '../../models/task.model';

@Component({
  selector: 'app-task-edit',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './task-edit.component.html',
  styleUrls: ['./task-edit.component.css']
})
export class TaskEditComponent implements OnInit {
  task: Task | undefined;
  saved = false;
  errorMessage = '';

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
    const id = this.route.parent?.snapshot.paramMap.get('id');
    if (id) {
      this.task = this.taskService.getTaskById(Number(id));
    }
  }

  save(): void {
    if (!this.task) {
      this.errorMessage = 'Task not found. Cannot save changes.';
      return;
    }
    this.taskService.updateTask(this.task);
    this.saved = true;
    this.errorMessage = '';
    setTimeout(() => {
      this.saved = false;
    }, 2500);
  }

  goBack(): void {
    const id = this.task?.id;
    this.router.navigate(id ? ['/tasks', id] : ['/tasks']);
  }
}
