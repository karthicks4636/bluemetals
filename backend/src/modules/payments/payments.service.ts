import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class PaymentsService {
  constructor(private prisma: PrismaService) {}

  async createRazorpayOrder(orderData: any) {
    // In production, integrate with Razorpay SDK
    // For now, return mock response
    return {
      id: 'order_' + Math.random().toString(36).substr(2, 9),
      amount: orderData.amount * 100, // Razorpay expects amount in paise
      currency: 'INR',
      status: 'created',
    };
  }

  async verifyPayment(paymentData: any) {
    const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = paymentData;

    // In production, verify signature with Razorpay
    // For now, update payment status
    const payment = await this.prisma.payment.findFirst({
      where: { orderId },
    });

    if (payment) {
      await this.prisma.payment.update({
        where: { id: payment.id },
        data: {
          razorpayPaymentId,
          razorpayOrderId,
          status: 'COMPLETED',
        },
      });

      // Update order status
      await this.prisma.order.update({
        where: { id: orderId },
        data: { status: 'CONFIRMED' },
      });
    }

    return { success: true };
  }
}