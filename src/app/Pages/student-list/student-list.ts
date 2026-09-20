import { Component, OnInit, signal } from '@angular/core';
import { StudentApi } from '../../Apis/student-api';
import { studentModel } from '../../Interface';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-student-list',
  imports: [RouterLink],
  templateUrl: './student-list.html',
  styleUrl: './student-list.css'
})
export class StudentList implements OnInit {

   students = signal<studentModel[]>([]);

  constructor(private studentApi: StudentApi,private router: Router) {}

  ngOnInit() {
    this.getStudents();
  }

  getStudents() {
    this.studentApi.getStudents().subscribe({
      next: (response) => {
        this.students.set(response.result ?? []);
      },
      error: (error) => {
        console.error(error);
      }
    });
  }

  deleteStudent(id: number) {
  this.studentApi.deleteStudent(id).subscribe({
    next: () => {
      this.students.update(students =>
        students.filter(student => student.id !== id)
      );
    },
    error: (error) => {
      console.error('Error deleting student:', error);
    }
  });
}



}