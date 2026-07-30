import { Request, Response, NextFunction } from 'express';
import { ValidationError } from '../utils/errors';

interface ValidationRule {
  field: string;
  required?: boolean;
  type?: string;
  min?: number;
  max?: number;
  minLength?: number;
  maxLength?: number;
  pattern?: RegExp;
  message?: string;
  enum?: string[];
}

export const validate = (rules: ValidationRule[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const errors: any[] = [];
    const data = { ...req.body, ...req.params, ...req.query };

    for (const rule of rules) {
      const value = data[rule.field];

      // Check required
      if (rule.required && (value === undefined || value === null || value === '')) {
        errors.push({
          field: rule.field,
          message: rule.message || `${rule.field} is required`,
        });
        continue;
      }

      if (value === undefined || value === null) continue;

      // Check type
      if (rule.type === 'number' && isNaN(Number(value))) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be a number`,
        });
      }

      // Check string length
      if (typeof value === 'string') {
        if (rule.minLength !== undefined && value.length < rule.minLength) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at least ${rule.minLength} characters`,
          });
        }
        if (rule.maxLength !== undefined && value.length > rule.maxLength) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at most ${rule.maxLength} characters`,
          });
        }
      }

      // Check numeric range
      if (rule.type === 'number' || !isNaN(Number(value))) {
        const num = Number(value);
        if (rule.min !== undefined && num < rule.min) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at least ${rule.min}`,
          });
        }
        if (rule.max !== undefined && num > rule.max) {
          errors.push({
            field: rule.field,
            message: `${rule.field} must be at most ${rule.max}`,
          });
        }
      }

      // Check pattern
      if (rule.pattern && typeof value === 'string' && !rule.pattern.test(value)) {
        errors.push({
          field: rule.field,
          message: rule.message || `${rule.field} format is invalid`,
        });
      }

      // Check enum
      if (rule.enum && !rule.enum.includes(value)) {
        errors.push({
          field: rule.field,
          message: `${rule.field} must be one of: ${rule.enum.join(', ')}`,
        });
      }
    }

    if (errors.length > 0) {
      next(new ValidationError('Validation failed', errors));
    } else {
      next();
    }
  };
};
