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

  static generateRefreshToken(): string {
    return uuidv4() + '-' + uuidv4();
  }

  static async login(email: string, password: string, ipAddress: string, userAgent: string) {
    const user = await User.scope('withPassword').findOne({
      where: { email },
      include: [
        {
          model: Role,
          as: 'roles',
          through: { attributes: [] },
        },
        {
          model: Organization,
          as: 'organization',
        },
      ],
    });

    if (!user) {
      await this.recordLogin(0, ipAddress, userAgent, false, 'User not found');
      throw new AuthenticationError('Invalid email or password');
    }

    if (!user.isActive) {
      await this.recordLogin(user.id, ipAddress, userAgent, false, 'Account inactive');
      throw new AuthenticationError('Account is deactivated');
    }

    const isValidPassword = await user.validatePassword(password);
    if (!isValidPassword) {
      await this.recordLogin(user.id, ipAddress, userAgent, false, 'Invalid password');
      throw new AuthenticationError('Invalid email or password');
    }

    const accessToken = this.generateAccessToken(user);
    const refreshToken = this.generateRefreshToken();

    await RefreshToken.create({
      userId: user.id,
      token: refreshToken,
      expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), // 7 days
      revoked: false,
      revokedAt: null,
    } as any);

    await user.update({ lastLoginAt: new Date() });
    await this.recordLogin(user.id, ipAddress, userAgent, true);

    return {
      accessToken,
      refreshToken,
      user: user.toSafeJSON(),
      organization: user.get('organization'),
    };
  }

  static async refreshAccessToken(refreshTokenStr: string) {
    const token = await RefreshToken.findOne({
      where: { token: refreshTokenStr, revoked: false },
      include: [
        {
          model: User,
          as: 'user',
          include: [
            {
              model: Role,
              as: 'roles',
              through: { attributes: [] },
            },
          ],
        },
      ],
    });

    if (!token) {
      throw new AuthenticationError('Invalid refresh token');
    }

    if (token.expiresAt < new Date()) {
      throw new AuthenticationError('Refresh token expired');
    }

    const user = token.get('user') as any;
    const accessToken = this.generateAccessToken(user);

    return { accessToken };
  }

  static async logout(refreshTokenStr: string) {
    const token = await RefreshToken.findOne({
      where: { token: refreshTokenStr },
    });

    if (token) {
      await token.update({ revoked: true, revokedAt: new Date() });
    }

    return { message: 'Logged out successfully' };
  }

  static async changePassword(userId: number, currentPassword: string, newPassword: string) {
    const user = await User.scope('withPassword').findByPk(userId);
    if (!user) throw new AuthenticationError('User not found');

    const isValid = await user.validatePassword(currentPassword);
    if (!isValid) throw new AuthenticationError('Current password is incorrect');

    user.password = newPassword;
    await user.save();

    // Revoke all refresh tokens
    await RefreshToken.update(
      { revoked: true, revokedAt: new Date() },
      { where: { userId } }
    );

    return { message: 'Password changed successfully' };
  }

  static async getProfile(userId: number) {
    const user = await User.findByPk(userId, {
      include: [
        {
          model: Role,
          as: 'roles',
          through: { attributes: [] },
        },
        {
          model: Organization,
          as: 'organization',
        },
      ],
    });

    if (!user) throw new AuthenticationError('User not found');
    return user.toSafeJSON();
  }

  private static async recordLogin(
    userId: number,
    ipAddress: string,
    userAgent: string,
    success: boolean,
    failureReason?: string
  ) {
    try {
      await LoginHistory.create({
        userId,
        ipAddress,
        userAgent,
        loginAt: new Date(),
        success,
        failureReason: failureReason || '',
      });
    } catch (error) {
      logger.error('Failed to record login history:', error);
    }
  }
}
