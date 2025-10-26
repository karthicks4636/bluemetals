import { SuppliersService } from './suppliers.service';
export declare class SuppliersController {
    private suppliersService;
    constructor(suppliersService: SuppliersService);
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
    registerSupplier(req: any, supplierData: any): Promise<{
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
