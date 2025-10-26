import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';

@Injectable()
export class OrdersService {
  constructor(private prisma: PrismaService) {}

  async findByUserId(userId: string) {
    return this.prisma.order.findMany({
      where: { userId },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        supplier: {
          select: {
            businessName: true,
            address: true,
          },
        },
        payment: true,
        delivery: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string) {
    return this.prisma.order.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        supplier: {
          select: {
            businessName: true,
            address: true,
            latitude: true,
            longitude: true,
          },
        },
        payment: true,
        delivery: {
          include: {
            driver: {
              include: {
                user: {
                  select: {
                    firstName: true,
                    lastName: true,
                    phone: true,
                  },
                },
              },
            },
          },
        },
      },
    });
  }

  async createOrder(userId: string, orderData: any) {
    const { items, supplierId, deliveryAddress, deliveryLat, deliveryLng, notes } = orderData;
    
    // Calculate total amount
    const totalAmount = items.reduce((sum: number, item: any) => 
      sum + (item.price * item.quantity), 0
    );

    return this.prisma.order.create({
      data: {
        userId,
        supplierId,
        totalAmount,
        deliveryAddress,
        deliveryLat,
        deliveryLng,
        notes,
        items: {
          create: items.map((item: any) => ({
            productId: item.productId,
            quantity: item.quantity,
            price: item.price,
          })),
        },
        payment: {
          create: {
            amount: totalAmount,
            status: 'PENDING',
          },
        },
      },
      include: {
        items: {
          include: {
            product: true,
          },
        },
        payment: true,
      },
    });
  }

  async updateStatus(orderId: string, status: string) {
    return this.prisma.order.update({
      where: { id: orderId },
      data: { status },
    });
  }
}