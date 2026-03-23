import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  appTitle: string = 'Midterm Project';
  userImageUrl: string = 'https://via.placeholder.com/150';
  isHighlighted: boolean = true;
  currentDate: Date = new Date();

}