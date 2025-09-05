import { Request, Response } from "express";
import { UserService } from "../services/user.service";
import { BadRequestError } from "../utils/custom-errors";

export class UserController {
  private userService = new UserService();

  create = async (req: Request, res: Response) => {
    const { name, email, password, role } = req.body ?? {};

    if (!name || !email || !password || !role) {
      throw new BadRequestError("Missing required fields");
    }

    const user = await this.userService.createUser(name, email, password, role);
    const { password: _, ...userData } = user;

    return res.status(201).json({ message: "User created", user: userData });
  };
}
