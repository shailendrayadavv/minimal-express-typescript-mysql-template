import { RoleRepository } from "@repositories/role.repository";
import { UserRepository } from "@repositories/user.repository";
import { BcryptService } from "@services/bcrypt.service";
import { BadRequestError } from "@utils/custom-errors";

export class UserService {
  private userRepo = new UserRepository();
  private roleRepo = new RoleRepository();
  private bcryptService = new BcryptService();

  async createUser(
    name: string,
    email: string,
    password: string,
    role: string
  ) {
    const existing = await this.userRepo.getOneByEmail(email);
    if (existing) throw new BadRequestError("User already exists!");

    const roleEntity = await this.roleRepo.getOneByName(role);
    if (!roleEntity) throw new BadRequestError("Role not found!");

    const hashedPassword = await this.bcryptService.createHash(password);

    return this.userRepo.create(name, email, hashedPassword, roleEntity);
  }
}
