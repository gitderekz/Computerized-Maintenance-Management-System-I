import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import { v4 as uuidv4 } from 'uuid';
import { User, RefreshToken, LoginHistory, Role, Organization } from '../models';
import { AuthenticationError, BusinessRuleError } from '../utils/errors';
import logger from '../utils/logger';

export class AuthService {
  static generateAccessToken(user: any): string {
    return jwt.sign(
      {
        userId: user.id,
        organizationId: user.organizationId,
        email: user.email,
        roles: user.roles?.map((r: any) => r.slug) || [],
      },
      process.env.JWT_ACCESS_SECRET || 'secret',
      { expiresIn: (process.env.JWT_ACCESS_EXPIRES_IN || '15m') as any }
    );
  }

  // ... existing code ...

    await RefreshToken.create({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      revoked: false,
      revokedAt: null,
    } as any);