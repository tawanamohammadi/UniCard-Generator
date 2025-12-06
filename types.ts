
export interface StudentData {
  firstName: string;
  lastName: string;
  fatherName: string;
  studentId: string;
  nationalId: string;
  degreeLevel: string;
  major: string;
  expiryDate: string;
  photoUrl: string | null;
  // New fields for Certificate
  isVirtual: boolean;
  academicYear: string;
  issueDate: string;
}

export const INITIAL_STUDENT_DATA: StudentData = {
  firstName: "Arman",
  lastName: "Rahmani",
  fatherName: "Hossein",
  studentId: "402154389",
  nationalId: "3720984125",
  degreeLevel: "Bachelor's Degree",
  major: "Computer Software Engineering",
  expiryDate: "2027/06/30",
  photoUrl: null,
  isVirtual: true,
  academicYear: "2024-2025",
  issueDate: "2024/10/15"
};
