import { create } from 'zustand';

export const useStore = create((set, get) => ({
  // Theme
  darkMode: localStorage.getItem('darkMode') === 'true',
  toggleDarkMode: () => {
    const next = !get().darkMode;
    localStorage.setItem('darkMode', next);
    document.documentElement.classList.toggle('dark', next);
    set({ darkMode: next });
  },

  // Language
  language: 'en',
  setLanguage: () => {},

  // Cart
  cartItems: JSON.parse(localStorage.getItem('cart') || '[]'),
  cartOpen: false,

  toggleCart: () => set(s => ({ cartOpen: !s.cartOpen })),
  openCart: () => set({ cartOpen: true }),
  closeCart: () => set({ cartOpen: false }),

  addToCart: (product, selectedColor = 0, selectedStorage = 0, qty = 1) => {
    const { cartItems } = get();
    const key = `${product.id}-${selectedColor}-${selectedStorage}`;
    const existing = cartItems.find(i => i.key === key);
    let updated;
    if (existing) {
      updated = cartItems.map(i => i.key === key ? { ...i, qty: i.qty + qty } : i);
    } else {
      updated = [...cartItems, {
        key,
        product,
        selectedColor,
        selectedStorage,
        qty,
      }];
    }
    localStorage.setItem('cart', JSON.stringify(updated));
    set({ cartItems: updated, cartOpen: true });
  },

  removeFromCart: (key) => {
    const updated = get().cartItems.filter(i => i.key !== key);
    localStorage.setItem('cart', JSON.stringify(updated));
    set({ cartItems: updated });
  },

  updateQty: (key, qty) => {
    if (qty < 1) return;
    const updated = get().cartItems.map(i => i.key === key ? { ...i, qty } : i);
    localStorage.setItem('cart', JSON.stringify(updated));
    set({ cartItems: updated });
  },

  clearCart: () => {
    localStorage.setItem('cart', '[]');
    set({ cartItems: [] });
  },

  cartTotal: () => get().cartItems.reduce((sum, i) => sum + i.product.price * i.qty, 0),
  cartCount: () => get().cartItems.reduce((sum, i) => sum + i.qty, 0),

  // Wishlist
  wishlist: JSON.parse(localStorage.getItem('wishlist') || '[]'),
  toggleWishlist: (product) => {
    const { wishlist } = get();
    const exists = wishlist.find(p => p.id === product.id);
    const updated = exists ? wishlist.filter(p => p.id !== product.id) : [...wishlist, product];
    localStorage.setItem('wishlist', JSON.stringify(updated));
    set({ wishlist: updated });
  },
  isInWishlist: (id) => get().wishlist.some(p => p.id === id),

  // User Auth
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  login: (email, password, name = 'Ahmed Hassan') => {
    const initials = name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
    const mockUser = { email, name, initials };
    localStorage.setItem('user', JSON.stringify(mockUser));
    set({ user: mockUser });
    return true;
  },
  logout: () => {
    localStorage.removeItem('user');
    set({ user: null });
  },
}));
