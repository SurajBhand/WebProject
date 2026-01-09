import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/database';

export async function GET() {
  try {
    const stats = await prisma.analytics.aggregate({
      _count: { id: true },
      _sum: { processingTime: true },
    });

    return NextResponse.json({
      totalProcessed: stats._count.id || 0,
      totalProcessingTime: stats._sum.processingTime || 0,
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch analytics' }, { status: 500 });
  }
}