export interface Pet {
  id: number;
  name: string;
  age: number;
  breed: string;
  image?: string;
  vaccinations: string[];
  medicalHistory: string;
  nextReminder?: string;
}
