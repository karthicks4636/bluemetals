import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class ProductsService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.product.findMany({
      include: {
        supplierProducts: {
          where: { isActive: true },
          include: {
            supplier: {
              select: {
                id: true,
                businessName: true,
                address: true,
                latitude: true,
                longitude: true,
              },
            },
          },
        },
      },
    });
  }

  async findById(id: string) {
    return this.prisma.product.findUnique({
      where: { id },
      include: {
        supplierProducts: {
          where: { isActive: true },
          include: {
            supplier: {
              select: {
                id: true,
                businessName: true,
                address: true,
                latitude: true,
                longitude: true,
              },
            },
          },
        },
      },
    });
  }

  async findByLocation(lat: number, lng: number, radius: number = 10) {
    // Simple distance calculation - in production, use PostGIS
    return this.prisma.product.findMany({
      include: {
        supplierProducts: {
          where: { 
            isActive: true,
            supplier: {
              isActive: true,
              isVerified: true,
            },
          },
          include: {
            supplier: {
              select: {
                id: true,
                businessName: true,
                address: true,
                latitude: true,
                longitude: true,
              },
            },
          },
        },
      },
    });
  }
}