import { Controller, Get, Post, Put, Body, Param, UseGuards, Request } from '@nestjs/common';
import { OrdersService } from './orders.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('orders')
@UseGuards(JwtAuthGuard)
export class OrdersController {
  constructor(private ordersService: OrdersService) {}

  @Get()
  async getUserOrders(@Request() req) {
    return this.ordersService.findByUserId(req.user.userId);
  }

  @Get(':id')
  async getOrder(@Param('id') id: string) {
    return this.ordersService.findById(id);
  }

  @Post()
  async createOrder(@Request() req, @Body() orderData: any) {
    return this.ordersService.createOrder(req.user.userId, orderData);
  }

  @Put(':id/status')
  async updateOrderStatus(@Param('id') id: string, @Body() statusData: any) {
    return this.ordersService.updateStatus(id, statusData.status);
  }
}