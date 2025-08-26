import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'A3-Class-Student';
  companyName = 'Go Digital';
  students: Student[] =[
    {id:"1",studentName:"Raju",rollno:10},
   {id:"2",studentName:"Rakesh",rollno:20},
   {id:"3",studentName:"Ramesh",rollno:30}
  ]
  getGreeting():string {
    var name1 = "Ravi";
    return name1;
  }
  getCurrentDate(){
    return new Date().toDateString();
  }
}

export class Student{
  id:string="";
  studentName : string ="";
  rollno: number =0;
}
