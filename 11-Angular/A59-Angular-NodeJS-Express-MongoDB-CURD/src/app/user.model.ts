export interface User {
  _id?: string;              // Optional, only present in existing users
  name: string;
  email: string;
  age: number | null;
}