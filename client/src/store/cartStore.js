import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [], // [{ product, size, color, quantity }]
      isOpen: false,

      // Open/close the cart drawer
      openCart: () => set({ isOpen: true }),
      closeCart: () => set({ isOpen: false }),
      toggleCart: () => set((state) => ({ isOpen: !state.isOpen })),

      // Add item to cart (or increment quantity if same product+size+color)
      addItem: (product, size, color, quantity = 1) => {
        const { items } = get();
        const key = `${product._id}-${size}-${color}`;
        const existing = items.find(
          (i) => i._id === product._id && i.size === size && i.color === color
        );

        if (existing) {
          set({
            items: items.map((i) =>
              i._id === product._id && i.size === size && i.color === color
                ? { ...i, quantity: i.quantity + quantity }
                : i
            ),
          });
        } else {
          set({
            items: [
              ...items,
              {
                _id: product._id,
                name: product.name,
                slug: product.slug,
                brand: product.brand,
                price: product.price,
                image: product.images[0],
                size,
                color,
                quantity,
              },
            ],
          });
        }
      },

      // Remove item by product id + size + color
      removeItem: (productId, size, color) => {
        set({
          items: get().items.filter(
            (i) => !(i._id === productId && i.size === size && i.color === color)
          ),
        });
      },

      // Update quantity of a specific item
      updateQuantity: (productId, size, color, quantity) => {
        if (quantity < 1) return;
        set({
          items: get().items.map((i) =>
            i._id === productId && i.size === size && i.color === color
              ? { ...i, quantity }
              : i
          ),
        });
      },

      // Clear entire cart
      clearCart: () => set({ items: [] }),

      // Computed values
      get itemCount() {
        return get().items.reduce((sum, i) => sum + i.quantity, 0);
      },

      get subtotal() {
        return get().items.reduce((sum, i) => sum + i.price * i.quantity, 0);
      },
    }),
    {
      name: 'solemate-cart', // localStorage key
      partialize: (state) => ({ items: state.items }), // only persist items, not isOpen
    }
  )
);

export default useCartStore;
