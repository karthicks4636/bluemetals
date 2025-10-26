import { PrismaService } from '../../prisma/prisma.service';
export declare class PaymentsService {
    private prisma;
    constructor(prisma: PrismaService);
    createRazorpayOrder(orderData: any): Promise<{
        id: string;
        amount: number;
        currency: string;
        status: string;
    }>;
    verifyPayment(paymentData: any): Promise<{
        success: boolean;
    }>;
}
