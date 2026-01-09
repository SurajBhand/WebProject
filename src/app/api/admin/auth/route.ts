import { NextRequest, NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';

export async function POST(request: NextRequest) {
  try {
    const { email, password, accessKey } = await request.json();

    // Verify admin credentials
    if (email !== process.env.ADMIN_EMAIL || 
        password !== process.env.ADMIN_PASSWORD ||
        accessKey !== process.env.OWNER_ACCESS_KEY) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    // Generate JWT token
    const token = jwt.sign(
      { email, role: 'admin', timestamp: Date.now() },
      process.env.JWT_SECRET!,
      { expiresIn: '24h' }
    );

    return NextResponse.json({ 
      success: true, 
      token,
      user: { email, role: 'admin' }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Authentication failed' }, { status: 500 });
  }
}

// Middleware function for admin verification
export function verifyAdmin(token: string): boolean {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as any;
    return decoded.role === 'admin' && decoded.email === process.env.ADMIN_EMAIL;
  } catch {
    return false;
  }
}