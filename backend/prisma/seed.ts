import { PrismaClient } from '@prisma/client';
import * as bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting seed...');

  // Create products
  const msand = await prisma.product.create({
    data: {
      name: 'M-Sand (Manufactured Sand)',
      description: 'High-quality manufactured sand for construction',
      unit: 'ton',
      category: 'M_SAND',
    },
  });

  const psand = await prisma.product.create({
    data: {
      name: 'P-Sand (Plastering Sand)',
      description: 'Fine sand perfect for plastering work',
      unit: 'ton',
      category: 'P_SAND',
    },
  });

  // Create admin user
  const adminPassword = await bcrypt.hash('admin123', 12);
  const admin = await prisma.user.create({
    data: {
      email: 'admin@sandify.com',
      phone: '+919876543210',
      password: adminPassword,
      firstName: 'Admin',
      lastName: 'User',
      role: 'ADMIN',
    },
  });

  // Create supplier user
  const supplierPassword = await bcrypt.hash('supplier123', 12);
  const supplierUser = await prisma.user.create({
    data: {
      email: 'supplier@example.com',
      phone: '+919876543211',
      password: supplierPassword,
      firstName: 'Rajesh',
      lastName: 'Kumar',
      role: 'SUPPLIER',
    },
  });

  // Create supplier
  const supplier = await prisma.supplier.create({
    data: {
      userId: supplierUser.id,
      businessName: 'Kumar Sand Suppliers',
      gstNumber: '29ABCDE1234F1Z5',
      address: 'Industrial Area, Bangalore, Karnataka',
      latitude: 12.9716,
      longitude: 77.5946,
      isVerified: true,
    },
  });

  // Create supplier products
  await prisma.supplierProduct.createMany({
    data: [
      {
        supplierId: supplier.id,
        productId: msand.id,
        price: 1200,
        availability: 100,
      },
      {
        supplierId: supplier.id,
        productId: psand.id,
        price: 1000,
        availability: 50,
      },
    ],
  });

  // Create customer user
  const customerPassword = await bcrypt.hash('customer123', 12);
  const customer = await prisma.user.create({
    data: {
      email: 'customer@example.com',
      phone: '+919876543212',
      password: customerPassword,
      firstName: 'Priya',
      lastName: 'Sharma',
      role: 'CUSTOMER',
    },
  });

  console.log('✅ Seed completed successfully!');
  console.log('📧 Admin: admin@sandify.com / admin123');
  console.log('📧 Supplier: supplier@example.com / supplier123');
  console.log('📧 Customer: customer@example.com / customer123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });