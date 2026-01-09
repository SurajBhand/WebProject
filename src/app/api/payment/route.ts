import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '../../../lib/database'

export async function POST(request: NextRequest) {
  try {
    const { userId, amount, paymentMethod, planType } = await request.json()

    // Validate input
    if (!userId || !amount || !paymentMethod) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Create transaction record
    const transaction = await prisma.transaction.create({
      data: {
        userId,
        amount: parseFloat(amount),
        currency: 'INR',
        paymentMethod: paymentMethod.toUpperCase(),
        status: 'PENDING',
        description: `Upgrade to ${planType} plan`
      }
    })

    // For demo purposes, simulate payment processing
    // In production, integrate with actual payment gateway
    if (paymentMethod === 'upi') {
      // Generate UPI payment link
      const upiLink = `upi://pay?pa=webox@paytm&pn=WeboX&am=${amount}&cu=INR&tn=WeboX Pro Subscription&tr=${transaction.id}`
      
      return NextResponse.json({
        success: true,
        transactionId: transaction.id,
        paymentUrl: upiLink,
        message: 'UPI payment link generated'
      })
    } else if (paymentMethod === 'card') {
      // For card payments, you would integrate with Razorpay/Stripe
      // This is a mock response
      setTimeout(async () => {
        // Simulate successful payment after 3 seconds
        await prisma.transaction.update({
          where: { id: transaction.id },
          data: { status: 'SUCCESS' }
        })

        // Update user plan
        await prisma.user.update({
          where: { id: userId },
          data: { plan: 'PRO' }
        })

        // Create subscription
        await prisma.subscription.create({
          data: {
            userId,
            plan: 'PRO',
            status: 'ACTIVE',
            endDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000) // 30 days
          }
        })
      }, 3000)

      return NextResponse.json({
        success: true,
        transactionId: transaction.id,
        message: 'Payment processing initiated'
      })
    }

    return NextResponse.json(
      { error: 'Invalid payment method' },
      { status: 400 }
    )

  } catch (error) {
    console.error('Payment processing error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const transactionId = searchParams.get('transactionId')

    if (!transactionId) {
      return NextResponse.json(
        { error: 'Transaction ID required' },
        { status: 400 }
      )
    }

    const transaction = await prisma.transaction.findUnique({
      where: { id: transactionId },
      include: { user: true }
    })

    if (!transaction) {
      return NextResponse.json(
        { error: 'Transaction not found' },
        { status: 404 }
      )
    }

    return NextResponse.json({
      success: true,
      transaction: {
        id: transaction.id,
        status: transaction.status,
        amount: transaction.amount,
        paymentMethod: transaction.paymentMethod,
        createdAt: transaction.createdAt
      }
    })

  } catch (error) {
    console.error('Transaction fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}