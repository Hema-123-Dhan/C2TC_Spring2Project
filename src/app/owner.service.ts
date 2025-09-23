import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class StudentService {
  API = 'http://localhost:8080'; // your backend base URL

  constructor(private http: HttpClient) { }

  // Register a new student placement record
  public registerStudent(studentData: any) {
    // studentData should contain: studentname, companyname, jobrole, interview, placementdetails
    return this.http.post(${this.API}/studentservice, studentData);
  }

  // Get all student placement records
  public getStudents() {
    return this.http.get(${this.API}/studentservice);
  }

  // Delete a student placement record
  public deleteStudent(studentId: any) {
    return this.http.delete(${this.API}/studentservice/${studentId});
  }

  // Update a student placement record
  public updateStudent(student: any) {
    // student object should contain id and updated fields
    return this.http.put(${this.API}/studentservice/${student.id}, student);
  }
}