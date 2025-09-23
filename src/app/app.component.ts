import { Component } from '@angular/core';
import { NgForm } from '@angular/forms';
import { StudentService } from './student.service'; // <-- your new service

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'student-placement-module';

  constructor(private studentService: StudentService) {
    this.getStudentDetails();
  }

  // Register new student placement record
  register(registerForm: NgForm) {
    this.studentService.registerStudent(registerForm.value).subscribe(
      (resp: any) => {
        console.log(resp);
        registerForm.reset();
        this.getStudentDetails();
      },
      (err: any) => {
        console.error(err);
      }
    );
  }

  // Fetch all records
  getStudentDetails() {
    this.studentService.getStudents().subscribe(
      (resp) => {
        console.log(resp);
        this.studentDetails = resp;
      },
      (err) => {
        console.error(err);
      }
    );
  }

  // array of records
  studentDetails: any = null;

  // Delete record
  deleteStudent(student: any) {
    this.studentService.deleteStudent(student.id).subscribe(
      (resp) => {
        console.log(resp);
        this.getStudentDetails();
      },
      (err) => {
        console.error(err);
      }
    );
  }

  // Object used in edit modal
  studentToUpdate = {
    id: null as any,
    studentname: '',
    companyname: '',
    jobrole: '',
    interview: '',
    placementdetails: ''
  };

  // Fill modal with selected record
  edit(student: any) {
    this.studentToUpdate = { ...student };
  }

  // Update record
  updateStudent() {
    this.studentService.updateStudent(this.studentToUpdate).subscribe(
      (resp) => {
        console.log(resp);
        this.getStudentDetails();
      },
      (err) => {
        console.error(err);
      }
    );
  }
}