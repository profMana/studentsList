import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [],
  templateUrl: './student.html',
  styleUrl: './student.css',
})


export class Student {
  
  student:any ={
    name:"pippo",
    city:"Fossano",
    gender:"m",
    present:true
  }

}
