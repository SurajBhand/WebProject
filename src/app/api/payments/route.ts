import { NextRequest, NextResponse } from 'next/server';
import { PrismaClient } from '@prisma/client';
import crypto from 'crypto';

const prisma = new PrismaClient();

export async function POST(request: NextRequest) {
  try {
    const { amount, currency, orderId, customerInfo } = await request.json();
    
    // RBI compliance checks
    if (amount > 200000) { // Rs 2 lakh limit for digital payments
      return NextResponse.json({ error: 'Amount exceeds RBI limit' }, { status: 400 });
    }

    const transactionId = crypto.randomUUID();
    
    // Create payment record
    const payment = await prisma.payment.create({
      data: {
        transactionId,
        amount: parseFloat(amount),
        currency: currency || 'INR',
        status: 'PENDING',
        orderId,
        customerEmail: customerInfo.email,
        customerPhone: customerInfo.phone,
        paymentMethod: 'UPI',
        rbiCompliant: true
      }
    });

    // Simulate payment gateway response
    const paymentResponse = {
      transactionId,
      status: 'SUCCESS',
      gatewayResponse: {
        merchantId: process.env.MERCHANT_ID,
        orderId,
        amount,
        currency: 'INR',
        checksum: crypto.createHash('sha256').update(`${orderId}${amount}${process.env.MERCHANT_KEY}`).digest('hex')
      }
    };

    // Update payment status
    await prisma.payment.update({
      where: { id: payment.id },
      data: { 
        status: 'SUCCESS',
        gatewayTransactionId: transactionId,
        completedAt: new Date()
      }
    });

    return NextResponse.json(paymentResponse);
  } catch (error) {
    return NextResponse.json({ error: 'Payment processing failed' }, { status: 500 });
  }
}