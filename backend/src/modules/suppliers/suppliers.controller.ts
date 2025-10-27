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

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  async getSupplierProfile(@Request() req) {
    return this.suppliersService.getSupplierByUserId(req.user.userId);
  }

  @Get('products')
  @UseGuards(JwtAuthGuard)
  async getSupplierProducts(@Request() req) {
    return this.suppliersService.getSupplierProducts(req.user.userId);
  }

  @Post('products')
  @UseGuards(JwtAuthGuard)
  async addSupplierProduct(@Request() req, @Body() productData: any) {
    return this.suppliersService.addSupplierProduct(req.user.userId, productData);
  }

  @Put('products/:id')
  @UseGuards(JwtAuthGuard)
  async updateSupplierProduct(@Param('id') id: string, @Body() updateData: any) {
    return this.suppliersService.updateSupplierProduct(id, updateData);
  }

  @Delete('products/:id')
  @UseGuards(JwtAuthGuard)
  async deleteSupplierProduct(@Param('id') id: string) {
    return this.suppliersService.deleteSupplierProduct(id);
  }
}