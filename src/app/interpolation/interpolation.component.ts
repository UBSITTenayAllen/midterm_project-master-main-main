import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../user';

@Component({
  selector: 'app-interpolation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './interpolation.component.html',
  styleUrls: ['./interpolation.component.css'],
})
export class InterpolationComponent {
  text: string = 'interpolation';
  curly: string = '{{ }}';
  common: string = 'userName';
  methods: string = 'getWelcomeMessage()';
  title: string = 'Angular Interpolation Demo';

  studentName: string = 'Juan Dela Cruz';
  courseCode: string = 'APPDEV1';
  currentYear: number = new Date().getFullYear();

  dotnot: string = 'user.name';
  dotnot2: string = 'user?.profile?.role';
  jpipe: string = 'user | json';

  isActive: boolean = true;

  user: User = {
    id: 1,
    name: 'John Doe',
    position: 'Developer',
    department: 'IT',
    details: { role: [1, 'Admin'] },
  };

  skills: string[] = ['TypeScript', 'Angular', 'HTML', 'CSS'];

  roles: string[] = ['Admin', 'Editor', 'Viewer'];

  selectedCountryId: number | '' = '';

  countries = [
    { id: 1, name: 'Philippines' },
    { id: 2, name: 'Japan' },
    { id: 3, name: 'Canada' },
  ];

  getWelcomeMessage(): string {
    return `Welcome, ${this.studentName}!`;
  }
}
