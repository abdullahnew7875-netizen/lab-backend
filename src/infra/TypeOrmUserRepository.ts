import { User, UserRepository } from "../domain/User";
import { AppDataSource } from "./dataSource";
import { UserEntity } from "./UserEntity";

export class TypeOrmUserRepository implements UserRepository {
  private repo = AppDataSource.getRepository(UserEntity);

  create(name: string, email: string, passwordHash: string): Promise<User> {
    return this.repo.save(this.repo.create({ name, email, passwordHash }));
  }

  findByEmail(email: string): Promise<User | null> {
    return this.repo.findOneBy({ email });
  }

  findById(id: number): Promise<User | null> {
    return this.repo.findOneBy({ id });
  }
}
