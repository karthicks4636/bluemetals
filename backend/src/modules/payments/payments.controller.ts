import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { PaymentsService } from './payments.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('payments')
@UseGuards(JwtAuthGuard)
export class PaymentsController {
  constructor(private paymentsService: PaymentsService) {}

  @Post('create-order')
  async createRazorpayOrder(@Body() orderData: any) {
    return this.paymentsService.createRazorpayOrder(orderData);
  }

  @Post('verify')
  async verifyPayment(@Body() paymentData: any) {
    return this.paymentsService.verifyPayment(paymentData);
  }
}