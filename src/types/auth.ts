export interface User {
  id: number;
  email: string;
  role: 'ADMIN' | 'PET_OWNER';
  approved: boolean;
  emailVerified: boolean;
  profileComplete: boolean;
  name?: string;
}

export interface RegisterData {
  personal: { name: string; dob: string; nationality: string };
  address: { street: string; city: string; state: string; pincode: string };
  work: { company: string; position: string };
  email: string;
  phone: string;
}

export interface LoginData {
  email: string;
  password: string;
}
