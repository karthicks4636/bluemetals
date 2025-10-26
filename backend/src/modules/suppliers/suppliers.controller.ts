import { Controller, Get, Post, Body, UseGuards, Request } from '@nestjs/common';
import { SuppliersService } from './suppliers.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('suppliers')
export class SuppliersController {
  constructor(private suppliersService: SuppliersService) {}

  @Get()
  async findAll() {
    return this.suppliersService.findAll();
  }

  @Post('register')
  @UseGuards(JwtAuthGuard)
  async registerSupplier(@Request() req, @Body() supplierData: any) {
    return this.suppliersService.registerSupplier(req.user.userId, supplierData);
  }
}