import { PrismaService } from '../../prisma/prisma.service';
export declare class CartsService {
    private prisma;
    constructor(prisma: PrismaService);
    getOrCreateCart(userId: string): Promise<{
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
            cartId: string;
            quantity: number;
        })[];
    } & {
        id: string;
        userId: string;
    }>;
    addItem(userId: string, itemData: any): Promise<{
        id: string;
        productId: string;
        price: number;
        cartId: string;
        quantity: number;
    }>;
    updateItem(itemId: string, updateData: any): Promise<{
        id: string;
        productId: string;
        price: number;
        cartId: string;
        quantity: number;
    }>;
    removeItem(itemId: string): Promise<{
        id: string;
        productId: string;
        price: number;
        cartId: string;
        quantity: number;
    }>;
}
