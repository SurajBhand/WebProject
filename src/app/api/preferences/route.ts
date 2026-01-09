import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/database';

export async function PUT(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const { notifications, language } = await request.json();

    // Update user preferences in database
    const updatedUser = await prisma.user.update({
      where: { email: session.user.email },
      data: {
        notifications: notifications !== undefined ? notifications : true,
        language: language || 'en',
      },
    });
    
    return NextResponse.json({
      success: true,
      preferences: {
        notifications: updatedUser.notifications,
        language: updatedUser.language,
      },
    });
  } catch (error) {
    console.error('Preferences update error:', error);
    return NextResponse.json(
      { error: 'Failed to update preferences' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  try {
    const session = await getServerSession(authOptions);
    
    if (!session?.user?.email) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
      select: { notifications: true, language: true },
    });
    
    return NextResponse.json({
      success: true,
      preferences: {
        notifications: user?.notifications !== undefined ? user.notifications : true,
        language: user?.language || 'en',
      },
    });
  } catch (error) {
    console.error('Preferences fetch error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch preferences' },
      { status: 500 }
    );
  }
}