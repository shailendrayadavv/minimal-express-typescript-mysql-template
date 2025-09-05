import { IsNull, Repository } from "typeorm";
import { User } from "../database/entities/user.entity";
import { AppDataSource } from "../database/db-connection";
import { Role } from "../database/entities/role.entity";
import { RoleUserMapping } from "../database/entities/role-user-mapping.entity";

export class UserRepository {
  private repo: Repository<User>;
  constructor() {
    this.repo = AppDataSource.getRepository(User);
  }

  getOneByEmail(email: string) {
    return this.repo.findOne({
      where: { email, deleted_at: IsNull() },
      relations: { roleMappings: { role: true } },
    });
  }

  getOneById(id: number) {
    return this.repo.findOne({
      where: { id, deleted_at: IsNull() },
      relations: { roleMappings: { role: true } },
    });
  }

  create(name: string, email: string, password: string, role: Role) {
    const user = new User();
    user.email = email;
    user.name = name;
    user.password = password;
    user.created_by = "ADVANCED ACCESS"; // TODO: in future replace
    const roleMap = new RoleUserMapping();
    roleMap.role = role;
    roleMap.created_by = "ADVANCED ACCESS";
    user.roleMappings = [roleMap];
    return this.repo.save(user);
  }
}
