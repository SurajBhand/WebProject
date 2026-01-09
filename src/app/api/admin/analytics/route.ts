import { NextRequest, NextResponse } from 'next/server';
import { verifyAdminToken } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(request: NextRequest) {
  try {
    const authResult = await verifyAdminToken(request);
    if (!authResult.success) {
      return NextResponse.json({ error: authResult.error }, { status: 401 });
    }

    const { searchParams } = new URL(request.url);
    const period = searchParams.get('period') || '30'; // days
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - parseInt(period));

    // User Analytics
    const totalUsers = await prisma.user.count();
    const newUsers = await prisma.user.count({
      where: { createdAt: { gte: startDate } }
    });

    // Transaction Analytics - with fallback for missing table
    let totalTransactions = 0;
    let recentTransactions = 0;
    let totalRevenue = 0;
    let recentRevenue = 0;
    let paymentMethods: any[] = [];
    let transactionStatus: any[] = [];
    let failedTransactions = 0;
    let suspiciousTransactions = 0;
    let dailyTransactions: any[] = [];

    try {
      totalTransactions = await prisma.transaction.count();
      recentTransactions = await prisma.transaction.count({
        where: { createdAt: { gte: startDate } }
      });

      const totalRevenueResult = await prisma.transaction.aggregate({
        _sum: { amount: true },
        where: { status: 'COMPLETED' }
      });
      totalRevenue = totalRevenueResult._sum.amount || 0;

      const recentRevenueResult = await prisma.transaction.aggregate({
        _sum: { amount: true },
        where: { 
          status: 'COMPLETED',
          createdAt: { gte: startDate }
        }
      });
      recentRevenue = recentRevenueResult._sum.amount || 0;

      // Payment Method Distribution
      paymentMethods = await prisma.transaction.groupBy({
        by: ['paymentMethod'],
        _count: { paymentMethod: true },
        where: { createdAt: { gte: startDate } }
      });

      // Transaction Status Distribution
      transactionStatus = await prisma.transaction.groupBy({
        by: ['status'],
        _count: { status: true },
        where: { createdAt: { gte: startDate } }
      });

      // RBI Compliance Metrics
      failedTransactions = await prisma.transaction.count({
        where: { 
          status: 'FAILED',
          createdAt: { gte: startDate }
        }
      });

      suspiciousTransactions = await prisma.transaction.count({
        where: { 
          amount: { gt: 200000 }, // Transactions above 2 lakh
          createdAt: { gte: startDate }
        }
      });

      // Daily transaction trends
      dailyTransactions = await prisma.transaction.groupBy({
        by: ['createdAt'],
        _count: { id: true },
        _sum: { amount: true },
        where: { createdAt: { gte: startDate } },
        orderBy: { createdAt: 'asc' }
      });
    } catch (transactionError) {
      console.log('Transaction table not found, using default values');
    }

    return NextResponse.json({
      success: true,
      data: {
        overview: {
          totalUsers,
          newUsers,
          totalTransactions,
          recentTransactions,
          totalRevenue,
          recentRevenue
        },
        distributions: {
          paymentMethods: paymentMethods.map(pm => ({
            method: pm.paymentMethod,
            count: pm._count?.paymentMethod || 0
          })),
          transactionStatus: transactionStatus.map(ts => ({
            status: ts.status,
            count: ts._count?.status || 0
          }))
        },
        compliance: {
          failedTransactions,
          suspiciousTransactions,
          failureRate: totalTransactions > 0 ? (failedTransactions / totalTransactions * 100).toFixed(2) : 0
        },
        trends: {
          daily: dailyTransactions.map(dt => ({
            date: dt.createdAt.toISOString().split('T')[0],
            count: dt._count?.id || 0,
            amount: dt._sum?.amount || 0
          }))
        }
      }
    });

  } catch (error) {
    console.error('Analytics API error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch analytics data' },
      { status: 500 }
    );
  }
}