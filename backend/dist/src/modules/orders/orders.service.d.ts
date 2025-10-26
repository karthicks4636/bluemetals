import { PrismaService } from '../../prisma/prisma.service';
export declare class OrdersService {
    private prisma;
    constructor(prisma: PrismaService);
    findByUserId(userId: string): Promise<({
        supplier: {
            businessName: string;
            address: string;
        };
        delivery: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            driverId: string;
            estimatedTime: Date;
            actualTime: Date;
            currentLat: number;
            currentLng: number;
            proofOfDelivery: string;
            deliveryNotes: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            orderId: string;
            razorpayOrderId: string;
            razorpayPaymentId: string;
            amount: number;
            method: string;
        };
        items: ({
            product: {
                id: string;
                name: string;
                description: string;
                unit: string;
                category: string;
            };
        } & {
            id: string;
            productId: string;
            price: number;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        supplierId: string;
        status: string;
        totalAmount: number;
        deliveryAddress: string;
        deliveryLat: number;
        deliveryLng: number;
        notes: string;
    })[]>;
    findById(id: string): Promise<{
        supplier: {
            businessName: string;
            address: string;
            latitude: number;
            longitude: number;
        };
        delivery: {
            driver: {
                user: {
                    phone: string;
                    firstName: string;
                    lastName: string;
                };
            } & {
                id: string;
                isActive: boolean;
                userId: string;
                licenseNumber: string;
                vehicleNumber: string;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            orderId: string;
            driverId: string;
            estimatedTime: Date;
            actualTime: Date;
            currentLat: number;
            currentLng: number;
            proofOfDelivery: string;
            deliveryNotes: string;
        };
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            orderId: string;
            razorpayOrderId: string;
            razorpayPaymentId: string;
            amount: number;
            method: string;
        };
        items: ({
            product: {
                id: string;
                name: string;
                description: string;
                unit: string;
                category: string;
            };
        } & {
            id: string;
            productId: string;
            price: number;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        supplierId: string;
        status: string;
        totalAmount: number;
        deliveryAddress: string;
        deliveryLat: number;
        deliveryLng: number;
        notes: string;
    }>;
    createOrder(userId: string, orderData: any): Promise<{
        payment: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            orderId: string;
            razorpayOrderId: string;
            razorpayPaymentId: string;
            amount: number;
            method: string;
        };
        items: ({
            product: {
                id: string;
                name: string;
                description: string;
                unit: string;
                category: string;
            };
        } & {
            id: string;
            productId: string;
            price: number;
            quantity: number;
            orderId: string;
        })[];
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        supplierId: string;
        status: string;
        totalAmount: number;
        deliveryAddress: string;
        deliveryLat: number;
        deliveryLng: number;
        notes: string;
    }>;
    updateStatus(orderId: string, status: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
        supplierId: string;
        status: string;
        totalAmount: number;
        deliveryAddress: string;
        deliveryLat: number;
        deliveryLng: number;
        notes: string;
    }>;
}
