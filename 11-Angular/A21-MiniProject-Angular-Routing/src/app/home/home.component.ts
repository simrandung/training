import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  genres = [
    { name: 'Romance', description: 'Fall in love with timeless romance novels.' },
    { name: 'Mystery', description: 'Unravel secrets and thrilling crimes.' },
    { name: 'Self-help', description: 'Books that change how you think and live.' },
  ];
  

}
