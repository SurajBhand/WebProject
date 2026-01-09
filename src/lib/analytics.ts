import { prisma } from './database';

export class Analytics {
  async trackImageProcessing(userId: string, imageId: string, processingTime: number, originalSize: number, optimizedSize: number) {
    const savings = ((originalSize - optimizedSize) / originalSize) * 100;
    
    await prisma.image.update({
      where: { id: imageId },
      data: { status: 'COMPLETED', optimizedSize }
    });

    return { processingTime, savings };
  }

  async getUserStats(userId: string) {
    const user = await prisma.user.findUnique({
      where: { id: userId },
      include: {
        images: true,
        transactions: true,
        subscriptions: true,
      }
    });

    if (!user) return null;

    const totalImages = user.images.length;
    const totalSavings = user.images.reduce((acc, img) => {
      if (img.optimizedSize) {
        return acc + (img.fileSize - img.optimizedSize);
      }
      return acc;
    }, 0);

    const avgProcessingTime = user.images.length > 0 
      ? user.images.reduce((acc, img) => acc + (img.updatedAt.getTime() - img.createdAt.getTime()), 0) / user.images.length
      : 0;

    return {
      totalImages,
      totalSavings,
      avgProcessingTime,
      monthlyUploads: user.monthlyUploads,
      plan: user.plan,
      memberSince: user.createdAt,
    };
  }

  async getAdminDashboard() {
    const totalUsers = await prisma.user.count();
    const totalImages = await prisma.image.count();
    const totalRevenue = await prisma.transaction.aggregate({
      where: { status: 'SUCCESS' },
      _sum: { amount: true }
    });

    const recentImages = await prisma.image.findMany({
      take: 10,
      orderBy: { createdAt: 'desc' },
      include: { user: { select: { email: true, name: true } } }
    });

    const usersByPlan = await prisma.user.groupBy({
      by: ['plan'],
      _count: true
    });

    const imagesByStatus = await prisma.image.groupBy({
      by: ['status'],
      _count: true
    });

    return {
      totalUsers,
      totalImages,
      totalRevenue: totalRevenue._sum.amount || 0,
      recentImages,
      usersByPlan,
      imagesByStatus,
    };
  }

  async getSystemHealth() {
    const last24h = new Date(Date.now() - 24 * 60 * 60 * 1000);
    
    const recentUploads = await prisma.image.count({
      where: { createdAt: { gte: last24h } }
    });

    const failedImages = await prisma.image.count({
      where: { status: 'FAILED', createdAt: { gte: last24h } }
    });

    const successRate = recentUploads > 0 ? ((recentUploads - failedImages) / recentUploads) * 100 : 100;

    return {
      recentUploads,
      failedImages,
      successRate,
      timestamp: new Date(),
    };
  }

  async trackUsage(userId: string) {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return false;

    const now = new Date();
    const lastReset = new Date(user.lastResetDate);
    const daysSinceReset = (now.getTime() - lastReset.getTime()) / (1000 * 60 * 60 * 24);

    if (daysSinceReset >= 30) {
      await prisma.user.update({
        where: { id: userId },
        data: { monthlyUploads: 1, lastResetDate: now, totalUploads: { increment: 1 } }
      });
    } else {
      await prisma.user.update({
        where: { id: userId },
        data: { monthlyUploads: { increment: 1 }, totalUploads: { increment: 1 } }
      });
    }

    return true;
  }

  async checkUsageLimit(userId: string): Promise<{ allowed: boolean; remaining: number; limit: number }> {
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user) return { allowed: false, remaining: 0, limit: 0 };

    const limits = { FREE: 10, PRO: 100, ENTERPRISE: 1000 };
    const limit = limits[user.plan as keyof typeof limits];
    const remaining = limit - user.monthlyUploads;

    return { allowed: remaining > 0, remaining, limit };
  }
}

export const analytics = new Analytics();
