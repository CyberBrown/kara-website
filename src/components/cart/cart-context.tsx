import {
  component$,
  createContextId,
  useContextProvider,
  useContext,
  useStore,
  Slot,
  $,
  type QRL,
} from "@builder.io/qwik";

export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
}

export interface CartState {
  items: CartItem[];
  totalItems: number;
  totalPrice: number;
}

export interface CartActions {
  addItem: QRL<(item: Omit<CartItem, "quantity">, quantity?: number) => void>;
  removeItem: QRL<(id: string) => void>;
  updateQuantity: QRL<(id: string, quantity: number) => void>;
  clearCart: QRL<() => void>;
}

export type CartContext = CartState & CartActions;

export const CartContextId = createContextId<CartContext>("cart-context");

export const CartProvider = component$(() => {
  const state = useStore<CartState>({
    items: [],
    totalItems: 0,
    totalPrice: 0,
  });

  const recalculateTotals = $(() => {
    state.totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
    state.totalPrice = state.items.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  });

  const addItem = $(
    async (item: Omit<CartItem, "quantity">, quantity: number = 1) => {
      const existingIndex = state.items.findIndex((i) => i.id === item.id);
      if (existingIndex >= 0) {
        state.items[existingIndex].quantity += quantity;
      } else {
        state.items.push({ ...item, quantity });
      }
      await recalculateTotals();
    }
  );

  const removeItem = $(async (id: string) => {
    const index = state.items.findIndex((i) => i.id === id);
    if (index >= 0) {
      state.items.splice(index, 1);
      await recalculateTotals();
    }
  });

  const updateQuantity = $(async (id: string, quantity: number) => {
    const item = state.items.find((i) => i.id === id);
    if (item) {
      if (quantity <= 0) {
        const index = state.items.findIndex((i) => i.id === id);
        state.items.splice(index, 1);
      } else {
        item.quantity = quantity;
      }
      await recalculateTotals();
    }
  });

  const clearCart = $(async () => {
    state.items = [];
    await recalculateTotals();
  });

  const context: CartContext = {
    ...state,
    get items() {
      return state.items;
    },
    get totalItems() {
      return state.totalItems;
    },
    get totalPrice() {
      return state.totalPrice;
    },
    addItem,
    removeItem,
    updateQuantity,
    clearCart,
  };

  useContextProvider(CartContextId, context);

  return <Slot />;
});

export const useCart = () => useContext(CartContextId);
