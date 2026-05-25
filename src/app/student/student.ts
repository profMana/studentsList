import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-student',
  imports: [CommonModule],
  templateUrl: './student.html',
  styleUrl: './student.css',
})


export class Student {
  

  student:any ={
    name:"pippo",
    city:"Fossano",
    gender:"m",
    present:false
  }

  getStyle(student:any){
    const backColor:string = student.present ? '#eee' : '#ccc'
    const color:string = student.present ? '' : '#F00'
    const bold:string = student.present ? '' : 'bold'
  }

}
