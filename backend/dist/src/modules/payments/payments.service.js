"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PaymentsService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../../prisma/prisma.service");
let PaymentsService = class PaymentsService {
    constructor(prisma) {
        this.prisma = prisma;
    }
    async createRazorpayOrder(orderData) {
        return {
            id: 'order_' + Math.random().toString(36).substr(2, 9),
            amount: orderData.amount * 100,
            currency: 'INR',
            status: 'created',
        };
    }
    async verifyPayment(paymentData) {
        const { orderId, razorpayPaymentId, razorpayOrderId, razorpaySignature } = paymentData;
        const payment = await this.prisma.payment.findFirst({
            where: { orderId },
        });
        if (payment) {
            await this.prisma.payment.update({
                where: { id: payment.id },
                data: {
                    razorpayPaymentId,
                    razorpayOrderId,
                    status: 'COMPLETED',
                },
            });
            await this.prisma.order.update({
                where: { id: orderId },
                data: { status: 'CONFIRMED' },
            });
        }
        return { success: true };
    }
};
PaymentsService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService])
], PaymentsService);
exports.PaymentsService = PaymentsService;
//# sourceMappingURL=payments.service.js.map