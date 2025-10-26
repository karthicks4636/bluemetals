import { PaymentsService } from './payments.service';
export declare class PaymentsController {
    private paymentsService;
    constructor(paymentsService: PaymentsService);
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
