import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  //templateUrl: './app.component.html',
  template:'<img [src] = "imageUrl" alt = "No Pictures" />',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A8-OneWay-PropertyBinding';
  imageUrl = 'https://hips.hearstapps.com/hmg-prod/images/dog-puppy-on-garden-royalty-free-image-1586966191.jpg?crop=1xw:0.74975xh;0,0.190xh&resize=1200:*';
  isdisabled = false;
}
