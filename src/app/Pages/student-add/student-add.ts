import { Component, OnInit, signal } from '@angular/core';
import { Router, RouterLink,ActivatedRoute } from '@angular/router';
import { FormControl, FormGroup, ReactiveFormsModule,Validators  } from '@angular/forms';
import { countryModel, studentModel } from '../../Interface';
import { StudentApi } from '../../Apis/student-api';
import { CountryApi } from '../../Apis/country-api';
import { ToastrService } from '@openng/ngx-toastr';


@Component({
  imports: [RouterLink,ReactiveFormsModule],
  selector: 'app-student-add',
  styleUrl: './student-add.css',
  templateUrl: './student-add.html',
})
export class StudentAdd implements OnInit {

countries = signal<countryModel[]>([]);


  constructor(private studentApi: StudentApi,private countryApi: CountryApi,private toastr: ToastrService,private router: Router,
  private route: ActivatedRoute) {}

  ngOnInit() {
    this.getCountries();
    const id = this.route.snapshot.paramMap.get('id');
      if (id) {
    this.getStudentById(Number(id));
  }
  }

studentForm = new FormGroup({
  id: new FormControl<number>(0, { nonNullable: true }),

  name: new FormControl('', {
    nonNullable: true,
    validators: [Validators.required]
  }),

  age: new FormControl<number>(0, {
    nonNullable: true,
    validators: [Validators.required, Validators.min(1)]
  }),

  countryId: new FormControl<number>(0, {
    nonNullable: true,
    validators: [Validators.required, Validators.min(1)]
  })
});

  getStudentById(studentId: number) {
  this.studentApi.getStudent(studentId).subscribe({
    next: (response) => {
      const student = response.result;

      this.studentForm.patchValue({
        id: student.id,
        name: student.name,
        age: student.age,
        countryId: student.countryId
      });

      console.log(response);
    },
    error: (error) => {
      console.error(error);
    }
  });
}
   getCountries() {
    this.countryApi.getCountries().subscribe({
      next: (response) => {
        this.countries.set(response.result ?? []);
        console.log(response);
        
      },
      error: (error) => {
        console.error(error);
        
      }
    });
  }

  saveStudent() {
  if (this.studentForm.invalid) {
  this.studentForm.markAllAsTouched();
  return;
}
    const student = this.studentForm.getRawValue();


  if (student.id === 0 || student.id === null) {
    this.studentApi.addStudent(student).subscribe({
      next: (response) => {
        console.log(response);
        this.toastr.success('Student added successfully!');
        this.router.navigate(['/studentList']);
      },
      error: (error) => {
        console.error(error);
        this.toastr.error('Error Occurred!');
      }
    });
  } else {
    this.studentApi.updateStudent(student).subscribe({
      next: (response) => {
        console.log(response);
        this.toastr.success('Student updated successfully!');
        this.router.navigate(['/studentList']);
      },
      error: (error) => {
        console.error(error);
        this.toastr.error('Error Occurred!');
      }
    });
  }
}

}
