import crypto from 'crypto';

export class PaymentGateway {
  private merchantId: string;
  private merchantKey: string;

  constructor() {
    this.merchantId = process.env.MERCHANT_ID || 'TEST_MERCHANT';
    this.merchantKey = process.env.MERCHANT_KEY || 'TEST_KEY';
  }

  // RBI compliance validation
  validatePayment(amount: number, currency: string = 'INR'): { valid: boolean; error?: string } {
    if (amount <= 0) return { valid: false, error: 'Invalid amount' };
    if (amount > 200000) return { valid: false, error: 'Exceeds RBI daily limit' };
    if (currency !== 'INR') return { valid: false, error: 'Only INR supported for RBI compliance' };
    return { valid: true };
  }

  // Generate secure checksum
  generateChecksum(orderId: string, amount: number): string {
    const data = `${orderId}|${amount}|${this.merchantId}`;
    return crypto.createHmac('sha256', this.merchantKey).update(data).digest('hex');
  }

  // Verify payment callback
  verifyCallback(orderId: string, amount: number, checksum: string): boolean {
    const expectedChecksum = this.generateChecksum(orderId, amount);
    return crypto.timingSafeEqual(Buffer.from(checksum), Buffer.from(expectedChecksum));
  }

  // UPI payment link generation
  generateUPILink(amount: number, orderId: string, merchantName: string = 'WeboX'): string {
    const upiId = process.env.UPI_ID || 'merchant@paytm';
    return `upi://pay?pa=${upiId}&pn=${merchantName}&tr=${orderId}&am=${amount}&cu=INR`;
  }
}

export const paymentGateway = new PaymentGateway();