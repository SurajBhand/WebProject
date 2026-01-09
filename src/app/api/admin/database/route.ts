import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const table = searchParams.get('table');
    
    if (!table) {
      const tables = await prisma.$queryRaw`SELECT name FROM sqlite_master WHERE type='table'`;
      return NextResponse.json({ tables });
    }

    const data = await (prisma as any)[table].findMany();
    return NextResponse.json({ data });
  } catch (error) {
    return NextResponse.json({ error: 'Database query failed' }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const { table, data, action } = await request.json();
    
    let result;
    switch (action) {
      case 'create':
        result = await (prisma as any)[table].create({ data });
        break;
      case 'update':
        result = await (prisma as any)[table].update({
          where: { id: data.id },
          data
        });
        break;
      case 'delete':
        result = await (prisma as any)[table].delete({
          where: { id: data.id }
        });
        break;
    }
    
    return NextResponse.json({ result });
  } catch (error) {
    return NextResponse.json({ error: 'Database operation failed' }, { status: 500 });
  }
}