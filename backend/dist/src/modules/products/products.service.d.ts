import { PrismaService } from '../../prisma/prisma.service';
export declare class ProductsService {
    private prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<({
        supplierProducts: ({
            supplier: {
                id: string;
                businessName: string;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            id: string;
            isActive: boolean;
            supplierId: string;
            productId: string;
            price: number;
            availability: number;
        })[];
    } & {
        id: string;
        name: string;
        description: string;
        unit: string;
        category: string;
    })[]>;
    findById(id: string): Promise<{
        supplierProducts: ({
            supplier: {
                id: string;
                businessName: string;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            id: string;
            isActive: boolean;
            supplierId: string;
            productId: string;
            price: number;
            availability: number;
        })[];
    } & {
        id: string;
        name: string;
        description: string;
        unit: string;
        category: string;
    }>;
    findByLocation(lat: number, lng: number, radius?: number): Promise<({
        supplierProducts: ({
            supplier: {
                id: string;
                businessName: string;
                address: string;
                latitude: number;
                longitude: number;
            };
        } & {
            id: string;
            isActive: boolean;
            supplierId: string;
            productId: string;
            price: number;
            availability: number;
        })[];
    } & {
        id: string;
        name: string;
        description: string;
        unit: string;
        category: string;
    })[]>;
}
