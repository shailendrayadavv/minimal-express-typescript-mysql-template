import { BcryptService } from "@services/bcrypt.service";
import { JwtService, TokenPayload, TokenType } from "@services/jwt.service";
import { UserRepository } from "@repositories/user.repository";
import { BadRequestError, UnauthorizedError } from "@utils/custom-errors";

export class AuthService {
  private userRepo = new UserRepository();
  private bcryptService = new BcryptService();
  private jwtService = new JwtService();

  async login(email: string, password: string) {
    const user = await this.userRepo.getOneByEmail(email);
    if (!user) throw new BadRequestError("User Not Found!");

    const isValid = await this.bcryptService.compareHash(
      password,
      user.password
    );
    if (!isValid) throw new BadRequestError("Invalid credentials");

    const payload: TokenPayload = {
      id: user.id,
      name: user.name,
      email: user.email,
      roles: user.roleMappings.map((x) => x.role.name),
    };

    const accessToken = this.jwtService.createToken(payload, TokenType.ACCESS);
    const refreshToken = this.jwtService.createToken(
      payload,
      TokenType.REFRESH
    );

    return { accessToken, refreshToken };
  }

  async refreshToken(refreshToken: string) {
    const payload = this.jwtService.verifyToken(refreshToken);
    if (!payload) throw new UnauthorizedError("Invalid refresh token");

    const { id, name, email, roles } = payload;
    const newAccessToken = this.jwtService.createToken(
      { id, name, email, roles },
      TokenType.ACCESS
    );
    return { accessToken: newAccessToken, refreshToken };
  }
}
