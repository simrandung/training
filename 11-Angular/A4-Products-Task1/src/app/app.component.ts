import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A4-Products-Task1';
  products : Product[] =[
    {id:"1",productName:"milk",productPrice:10},
   {id:"2",productName:"cheese",productPrice:200},
   {id:"3",productName:"jam",productPrice:300}
  ]
  getGreeting():string {
    var name1 = "Ravi";
    return name1;
  }
  getCurrentDate(){
    return new Date().toDateString();
  }

}

export class Product{
  id:string="";
  productName : string ="";
  productPrice: number =0;
}