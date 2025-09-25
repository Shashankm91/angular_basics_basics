import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';

//component decorator
@Component({
  selector: 'app-root',
  imports: [RouterOutlet,RouterLink],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'angular_basics_9am';
}
