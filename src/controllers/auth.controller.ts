import { Request, Response } from "express";
import { AuthService } from "../services/auth.service";
import { BadRequestError } from "../utils/custom-errors";

export class AuthController {
  private authService = new AuthService();

  login = async (req: Request, res: Response) => {
    const { email, password } = req.body ?? {};

    if (!email || !password) {
      throw new BadRequestError("Missing required fields");
    }

    const tokens = await this.authService.login(email, password);

    return res.status(201).json({ tokens });
  };

  refreshToken = async (req: Request, res: Response) => {
    const { refreshToken } = req.body ?? {};

    if (!refreshToken) {
      throw new BadRequestError("Missing required fields");
    }

    const tokens = await this.authService.refreshToken(refreshToken);

    return res.status(201).json({ tokens });
  };
}
