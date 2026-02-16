// user.interface.ts
export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  age: number;
  image: string;
  name: string;
}

export interface UserResponse {
  users: User[];
  total: number;
}