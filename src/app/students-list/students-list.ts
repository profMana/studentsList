import { Component } from '@angular/core';
import studentsList from "./students.json"
import { Student } from '../student/student';

@Component({
  selector: 'app-students-list',
  imports: [Student],
  templateUrl: './students-list.html',
  styleUrl: './students-list.css',
})

export class StudentsList {
  constructor(){
    console.log(studentsList)
  }

  // Creo una property che si chiama students
  students:any[] = studentsList

  cities=['Fossano', 'Bra', 'Cuneo', 'Alba']

}
