import { create } from 'zustand';

interface CartItem {
  id: string;
  productId: string;
  quantity: number;
  price: number;
  product: {
    id: string;
    name: string;
    description: string;
    unit: string;
    category: string;
  };
}

interface Cart {
  id: string;
  items: CartItem[];
}

interface CartState {
  cart: Cart | null;
  isLoading: boolean;
  setCart: (cart: Cart) => void;
  addItem: (item: CartItem) => void;
  updateItem: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  getTotalAmount: () => number;
  getTotalItems: () => number;
  setLoading: (loading: boolean) => void;
}

export const useCartStore = create<CartState>((set, get) => ({
  cart: null,
  isLoading: false,

  setCart: (cart) => set({ cart }),

  addItem: (item) => {
    const { cart } = get();
    if (!cart) return;

    const existingItemIndex = cart.items.findIndex(
      (i) => i.productId === item.productId
    );

    if (existingItemIndex >= 0) {
      const updatedItems = [...cart.items];
      updatedItems[existingItemIndex].quantity += item.quantity;
      set({
        cart: {
          ...cart,
          items: updatedItems,
        },
      });
    } else {
      set({
        cart: {
          ...cart,
          items: [...cart.items, item],
        },
      });
    }
  },

  updateItem: (itemId, quantity) => {
    const { cart } = get();
    if (!cart) return;

    const updatedItems = cart.items.map((item) =>
      item.id === itemId ? { ...item, quantity } : item
    );

    set({
      cart: {
        ...cart,
        items: updatedItems,
      },
    });
  },

  removeItem: (itemId) => {
    const { cart } = get();
    if (!cart) return;

    const updatedItems = cart.items.filter((item) => item.id !== itemId);
    set({
      cart: {
        ...cart,
        items: updatedItems,
      },
    });
  },

  clearCart: () => set({ cart: null }),

  getTotalAmount: () => {
    const { cart } = get();
    if (!cart) return 0;
    return cart.items.reduce((total, item) => total + item.price * item.quantity, 0);
  },

  getTotalItems: () => {
    const { cart } = get();
    if (!cart) return 0;
    return cart.items.reduce((total, item) => total + item.quantity, 0);
  },

  setLoading: (loading) => set({ isLoading: loading }),
}));