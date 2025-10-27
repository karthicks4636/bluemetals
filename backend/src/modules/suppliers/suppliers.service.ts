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

  async getSupplierByUserId(userId: string) {
    return this.prisma.supplier.findUnique({
      where: { userId },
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
          include: {
            product: true,
          },
        },
      },
    });
  }

  async getSupplierProducts(userId: string) {
    const supplier = await this.prisma.supplier.findUnique({
      where: { userId },
    });

    if (!supplier) {
      throw new Error('Supplier not found');
    }

    return this.prisma.supplierProduct.findMany({
      where: { supplierId: supplier.id },
      include: {
        product: true,
      },
    });
  }

  async addSupplierProduct(userId: string, productData: any) {
    const supplier = await this.prisma.supplier.findUnique({
      where: { userId },
    });

    if (!supplier) {
      throw new Error('Supplier not found');
    }

    return this.prisma.supplierProduct.create({
      data: {
        supplierId: supplier.id,
        productId: productData.productId,
        price: productData.price,
        availability: productData.availability,
      },
      include: {
        product: true,
      },
    });
  }

  async updateSupplierProduct(supplierProductId: string, updateData: any) {
    return this.prisma.supplierProduct.update({
      where: { id: supplierProductId },
      data: updateData,
      include: {
        product: true,
      },
    });
  }

  async deleteSupplierProduct(supplierProductId: string) {
    return this.prisma.supplierProduct.delete({
      where: { id: supplierProductId },
    });
  }
}