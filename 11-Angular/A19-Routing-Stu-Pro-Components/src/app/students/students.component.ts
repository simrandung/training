import { Component } from '@angular/core';

@Component({
  selector: 'app-students',
  templateUrl: './students.component.html',
  styleUrls: ['./students.component.css']
})
export class StudentsComponent {
  students : Student[] = [
    {studentname:"Ram",studentage:20},
    {studentname:"Shyam",studentage:21}
  ]

}

class Student {
  studentname : string = '';
  studentage : number = 0;
}
