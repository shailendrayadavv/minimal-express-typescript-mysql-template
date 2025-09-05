import jwt from "jsonwebtoken";
import { env } from "../utils/env";

export interface TokenPayload {
  id: number;
  name: string;
  email: string;
  roles: string[];
}

export enum TokenType {
  ACCESS = "ACCESS",
  REFRESH = "REFRESH",
}

export class JwtService {
  private secret: string;

  constructor() {
    this.secret = env.JWT_SECRET;
  }

  createToken(payload: TokenPayload, type: TokenType): string {
    return jwt.sign(payload, this.secret, {
      expiresIn: type === TokenType.ACCESS ? "15m" : "7 Days",
    });
  }

  verifyToken(token: string): TokenPayload | null {
    try {
      return jwt.verify(token, this.secret) as TokenPayload;
    } catch (err) {
      return null;
    }
  }
}
