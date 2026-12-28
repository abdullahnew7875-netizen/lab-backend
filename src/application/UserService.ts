import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { User, UserRepository } from "../domain/User";

export class AppError extends Error {
  constructor(public status: number, message: string) {
    super(message);
  }
}

// never send the password hash to the client
const toPublic = ({ passwordHash, ...user }: User) => user;

export class UserService {
  constructor(private users: UserRepository, private secret: string) {}

  async register(name: string, email: string, password: string) {
    if (!name || !email || !password) throw new AppError(400, "name, email and password are required");
    if (await this.users.findByEmail(email)) throw new AppError(409, "Email already registered");
    const hash = await bcrypt.hash(password, 10);
    return toPublic(await this.users.create(name, email, hash));
  }

  async login(email: string, password: string) {
    const user = email ? await this.users.findByEmail(email) : null;
    const valid = user?.passwordHash && password && (await bcrypt.compare(password, user.passwordHash));
    if (!user || !valid) throw new AppError(401, "Invalid email or password");
    return { token: jwt.sign({ userId: user.id }, this.secret, { expiresIn: "1h" }) };
  }

  async profile(id: number) {
    const user = await this.users.findById(id);
    if (!user) throw new AppError(404, "User not found");
    return toPublic(user);
  }
}
