export interface AppointmentSlot {
  id: number;
  date: string;
  time: string;
  type: 'online' | 'clinic';
  available: boolean;
}
