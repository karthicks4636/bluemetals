import { ProductsService } from './products.service';
export declare class ProductsController {
    private productsService;
    constructor(productsService: ProductsService);
    findAll(lat?: string, lng?: string): Promise<({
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
}
