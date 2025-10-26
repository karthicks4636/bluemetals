import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class SuppliersService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.supplier.findMany({
      where: { isActive: true, isVerified: true },
      include: {
        user: {
          select: {
            firstName: true,
            lastName: true,
            email: true,
            phone: true,
          },
        },
        supplierProducts: {
          where: { isActive: true },
          include: {
            product: true,
          },
        },
      },
    });
  }

  async registerSupplier(userId: string, data: any) {
    return this.prisma.supplier.create({
      data: {
        userId,
        ...data,
      },
    });
  }
}