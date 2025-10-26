"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcrypt = require("bcryptjs");
const prisma = new client_1.PrismaClient();
async function main() {
    console.log('🌱 Starting seed...');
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
//# sourceMappingURL=seed.js.map