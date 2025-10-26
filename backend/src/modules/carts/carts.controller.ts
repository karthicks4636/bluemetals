import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards, Request } from '@nestjs/common';
import { CartsService } from './carts.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('carts')
@UseGuards(JwtAuthGuard)
export class CartsController {
  constructor(private cartsService: CartsService) {}

  @Get()
  async getCart(@Request() req) {
    return this.cartsService.getOrCreateCart(req.user.userId);
  }

  @Post('items')
  async addItem(@Request() req, @Body() itemData: any) {
    return this.cartsService.addItem(req.user.userId, itemData);
  }

  @Put('items/:itemId')
  async updateItem(@Param('itemId') itemId: string, @Body() updateData: any) {
    return this.cartsService.updateItem(itemId, updateData);
  }

  @Delete('items/:itemId')
  async removeItem(@Param('itemId') itemId: string) {
    return this.cartsService.removeItem(itemId);
  }
}