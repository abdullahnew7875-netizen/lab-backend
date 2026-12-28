export interface User {
  id: number;
  name: string;
  email: string;
  passwordHash: string | null;
  createdAt: Date;
}

export interface UserRepository {
  create(name: string, email: string, passwordHash: string): Promise<User>;
  findByEmail(email: string): Promise<User | null>;
  findById(id: number): Promise<User | null>;
}
