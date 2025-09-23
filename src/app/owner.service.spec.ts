import { TestBed } from '@angular/core/testing';

import { StudentService } from './student.service';

describe('StudentService', () => {
  let service: StudentService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(StudentService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  // Example: you can add tests for each field/method
  it('should have default structure for a student record', () => {
    const sampleStudent = {
      studentname: '',
      companyname: '',
      jobrole: '',
      interview: '',
      placementdetails: ''
    };
    expect(sampleStudent).toEqual(jasmine.objectContaining({
      studentname: '',
      companyname: '',
      jobrole: '',
      interview: '',
      placementdetails: ''
    }));
  });

  // Example stub for testing registerStudent
  it('should have registerStudent method defined', () => {
    expect(service.registerStudent).toBeDefined();
  });

  // Example stub for testing getStudents
  it('should have getStudents method defined', () => {
    expect(service.getStudents).toBeDefined();
  });

  // Example stub for testing deleteStudent
  it('should have deleteStudent method defined', () => {
    expect(service.deleteStudent).toBeDefined();
  });

  // Example stub for testing updateStudent
  it('should have updateStudent method defined', () => {
    expect(service.updateStudent).toBeDefined();
  });
});