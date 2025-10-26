import { PrismaService } from '../../prisma/prisma.service';
export declare class SuppliersService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        supplierProducts: ({
            product: {
                id: string;
                name: string;
                description: string;
                unit: string;
                category: string;
            };
        } & {
            id: string;
            isActive: boolean;
            supplierId: string;
            productId: string;
            price: number;
            availability: number;
        })[];
        user: {
            email: string;
            phone: string;
            firstName: string;
            lastName: string;
        };
    } & {
        id: string;
        isActive: boolean;
        userId: string;
        businessName: string;
        gstNumber: string;
        address: string;
        latitude: number;
        longitude: number;
        isVerified: boolean;
    })[]>;
    registerSupplier(userId: string, data: any): Promise<{
        id: string;
        isActive: boolean;
        userId: string;
        businessName: string;
        gstNumber: string;
        address: string;
        latitude: number;
        longitude: number;
        isVerified: boolean;
    }>;
}
