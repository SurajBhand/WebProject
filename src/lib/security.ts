import { NextRequest, NextResponse } from 'next/server';

interface RateLimitStore {
  [key: string]: { count: number; resetTime: number };
}

const store: RateLimitStore = {};

export class RateLimiter {
  private limit: number;
  private windowMs: number;

  constructor(limit = 100, windowMs = 60000) {
    this.limit = limit;
    this.windowMs = windowMs;
  }

  check(identifier: string): { allowed: boolean; remaining: number; resetTime: number } {
    const now = Date.now();
    const record = store[identifier];

    if (!record || now > record.resetTime) {
      store[identifier] = { count: 1, resetTime: now + this.windowMs };
      return { allowed: true, remaining: this.limit - 1, resetTime: now + this.windowMs };
    }

    if (record.count >= this.limit) {
      return { allowed: false, remaining: 0, resetTime: record.resetTime };
    }

    record.count++;
    return { allowed: true, remaining: this.limit - record.count, resetTime: record.resetTime };
  }

  reset(identifier: string) {
    delete store[identifier];
  }
}

export const apiLimiter = new RateLimiter(100, 60000); // 100 requests per minute
export const uploadLimiter = new RateLimiter(20, 60000); // 20 uploads per minute
export const authLimiter = new RateLimiter(5, 300000); // 5 attempts per 5 minutes

export function withRateLimit(handler: Function, limiter: RateLimiter) {
  return async (req: NextRequest) => {
    const ip = req.headers.get('x-forwarded-for') || req.headers.get('x-real-ip') || 'unknown';
    const result = limiter.check(ip);

    if (!result.allowed) {
      return NextResponse.json(
        { error: 'Too many requests', resetTime: result.resetTime },
        { status: 429 }
      );
    }

    return handler(req);
  };
}

// Security headers
export function securityHeaders() {
  return {
    'X-DNS-Prefetch-Control': 'on',
    'Strict-Transport-Security': 'max-age=63072000; includeSubDomains',
    'X-Frame-Options': 'SAMEORIGIN',
    'X-Content-Type-Options': 'nosniff',
    'X-XSS-Protection': '1; mode=block',
    'Referrer-Policy': 'origin-when-cross-origin',
  };
}

// Input validation
export function validateEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function validatePassword(password: string): { valid: boolean; errors: string[] } {
  const errors: string[] = [];
  if (password.length < 8) errors.push('Password must be at least 8 characters');
  if (!/[A-Z]/.test(password)) errors.push('Password must contain uppercase letter');
  if (!/[a-z]/.test(password)) errors.push('Password must contain lowercase letter');
  if (!/[0-9]/.test(password)) errors.push('Password must contain number');
  return { valid: errors.length === 0, errors };
}

export function sanitizeFilename(filename: string): string {
  return filename.replace(/[^a-zA-Z0-9.-]/g, '_');
}
