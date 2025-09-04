import { AppDataSource } from "@database/db-connection";
import { Role } from "@database/entities/role.entity";
import { IsNull, Repository } from "typeorm";

export class RoleRepository {
  private repo: Repository<Role>;
  constructor() {
    this.repo = AppDataSource.getRepository(Role);
  }

  getOneByName(name: string) {
    return this.repo.findOne({
      where: { name, deleted_at: IsNull() },
    });
  }

  getOneById(id: number) {
    return this.repo.findOne({
      where: { id, deleted_at: IsNull() },
    });
  }
}
