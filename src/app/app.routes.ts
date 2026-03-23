import { Routes } from '@angular/router';
import { HomeComponent } from './comps/home/home.component';
import { InterpolationComponent } from './interpolation/interpolation.component';
import { PropertyBinding } from './property-binding/property-binding.component';
import { EventBinding } from './event/event.component';
import { TwoWayBinding } from './two-way/two-way.component';
import { ProductListComponent } from './products/product-list/product-list.component';
import { ProductDetailsComponent } from './products/product-details/product-details.component';
import { ProductSearchComponent } from './user/user.component';
import { TaskListComponent } from './tasks/task-list/task-list.component';
import { TaskDetailComponent } from './tasks/task-detail/task-detail.component';
import { TaskFormComponent } from './tasks/task-form/task-form.component';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: HomeComponent },
  { path: 'interpolation', component: InterpolationComponent },
  { path: 'property-binding', component: PropertyBinding },
  { path: 'event', component: EventBinding },
  { path: 'two-way', component: TwoWayBinding },
  { path: 'products/:id', component: ProductDetailsComponent },
  { path: 'products', component: ProductListComponent },
  { path: 'tasks/new', component: TaskFormComponent },
  { path: 'tasks/:id', component: TaskDetailComponent },
  { path: 'tasks', component: TaskListComponent },
  { path: 'user', component: ProductSearchComponent },
  { path: '**', redirectTo: 'home' },

];
