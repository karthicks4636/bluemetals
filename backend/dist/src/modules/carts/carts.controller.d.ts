import { CartsService } from './carts.service';
export declare class CartsController {
    private cartsService;
    constructor(cartsService: CartsService);
    getCart(req: any): Promise<{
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
    addItem(req: any, itemData: any): Promise<{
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
