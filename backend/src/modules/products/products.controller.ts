import { Controller, Get, Param, Query } from '@nestjs/common';
import { ProductsService } from './products.service';

@Controller('products')
export class ProductsController {
  constructor(private productsService: ProductsService) {}

  @Get()
  async findAll(@Query('lat') lat?: string, @Query('lng') lng?: string) {
    if (lat && lng) {
      return this.productsService.findByLocation(
        parseFloat(lat), 
        parseFloat(lng)
      );
    }
    return this.productsService.findAll();
  }

  @Get(':id')
  async findById(@Param('id') id: string) {
    return this.productsService.findById(id);
  }
}