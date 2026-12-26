import React, { createContext, useContext, useEffect, useState } from 'react';
import { Product, PRODUCTS } from '../data/products';

export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  createdAt: string;
}

export interface OrderRecord {
  id: string;
  date: string;
  items: {
    productId: string;
    name: string;
    image: string;
    size: string;
    quantity: number;
    priceDisplay: string;
  }[];
  shippingName: string;
  shippingEmail: string;
  shippingAddress: string;
  shippingCity: string;
  shippingCountry: string;
  notes?: string;
  status: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  orders: OrderRecord[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  toastMessage: string | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  addToCart: (productId: string, size?: string, quantity?: number) => void;
  removeFromCart: (productId: string, size: string) => void;
  updateCartQuantity: (productId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  registerUser: (name: string, email: string, password: string) => { ok: boolean; error?: string };
  loginUser: (email: string, password: string) => { ok: boolean; error?: string };
  logoutUser: () => void;
  placeOrder: (details: {
    shippingName: string;
    shippingEmail: string;
    shippingAddress: string;
    shippingCity: string;
    shippingCountry: string;
    notes?: string;
  }) => OrderRecord;
  showToast: (msg: string) => void;
  cartCount: number;
  getProductById: (id: string) => Product | undefined;
}

const StoreContext = createContext<StoreContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  CART: 'aurelle_cart_v1',
  WISHLIST: 'aurelle_wishlist_v1',
  USER: 'aurelle_user_v1',
  USERS_DB: 'aurelle_users_db_v1',
  ORDERS: 'aurelle_orders_v1',
};

interface StoredUser extends UserProfile {
  password: string;
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CART);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.WISHLIST);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [user, setUser] = useState<UserProfile | null>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.USER);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.ORDERS);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.WISHLIST, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const getProductById = (id: string) => PRODUCTS.find((p) => p.id === id);

  const addToCart = (productId: string, size?: string, quantity = 1) => {
    const product = getProductById(productId);
    if (!product) return;
    const chosenSize = size || product.sizes[0] || 'Standard';

    setCart((prev) => {
      const existing = prev.find((item) => item.productId === productId && item.size === chosenSize);
      if (existing) {
        return prev.map((item) =>
          item.productId === productId && item.size === chosenSize
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { productId, size: chosenSize, quantity }];
    });

    showToast(`${product.name} added to your shopping bag`);
    setIsCartOpen(true);
  };

  const removeFromCart = (productId: string, size: string) => {
    setCart((prev) => prev.filter((item) => !(item.productId === productId && item.size === size)));
  };

  const updateCartQuantity = (productId: string, size: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.size === size ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const product = getProductById(productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      if (product) {
        showToast(exists ? `Removed ${product.name} from wishlist` : `Saved ${product.name} to wishlist`);
      }
      return next;
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const registerUser = (name: string, email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    if (!name.trim() || !normalizedEmail || password.length < 6) {
      return { ok: false, error: 'Please provide your name, a valid email, and a password (min 6 characters).' };
    }
    let users: StoredUser[] = [];
    try {
      users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
    } catch {
      users = [];
    }
    if (users.some((u) => u.email === normalizedEmail)) {
      return { ok: false, error: 'An account with this email already exists. Please sign in.' };
    }
    const newUser: StoredUser = {
      id: `usr_${Date.now()}`,
      name: name.trim(),
      email: normalizedEmail,
      password,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem(STORAGE_KEYS.USERS_DB, JSON.stringify([...users, newUser]));
    const publicProfile: UserProfile = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
      createdAt: newUser.createdAt,
    };
    setUser(publicProfile);
    showToast(`Welcome to AURELLE, ${publicProfile.name}`);
    return { ok: true };
  };

  const loginUser = (email: string, password: string) => {
    const normalizedEmail = email.trim().toLowerCase();
    let users: StoredUser[] = [];
    try {
      users = JSON.parse(localStorage.getItem(STORAGE_KEYS.USERS_DB) || '[]');
    } catch {
      users = [];
    }
    const match = users.find((u) => u.email === normalizedEmail && u.password === password);
    if (!match) {
      return { ok: false, error: 'Invalid email or password. Please try again or create an account.' };
    }
    const publicProfile: UserProfile = {
      id: match.id,
      name: match.name,
      email: match.email,
      createdAt: match.createdAt,
    };
    setUser(publicProfile);
    showToast(`Welcome back, ${publicProfile.name}`);
    return { ok: true };
  };

  const logoutUser = () => {
    setUser(null);
    showToast('You have signed out of your AURELLE account');
  };

  const placeOrder: StoreContextValue['placeOrder'] = (details) => {
    const orderItems = cart.map((item) => {
      const p = getProductById(item.productId);
      return {
        productId: item.productId,
        name: p ? p.name : 'AURELLE Creation',
        image: p ? p.image : `${import.meta.env.BASE_URL}images/aquamarine-halo-ring.jpg`,
        size: item.size,
        quantity: item.quantity,
        priceDisplay: p ? p.priceDisplay : 'Price Placeholder — Upon Inquiry',
      };
    });

    const newOrder: OrderRecord = {
      id: `AUR-${Math.floor(100000 + Math.random() * 900000)}`,
      date: new Date().toLocaleDateString('en-GB', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }),
      items: orderItems,
      shippingName: details.shippingName,
      shippingEmail: details.shippingEmail,
      shippingAddress: details.shippingAddress,
      shippingCity: details.shippingCity,
      shippingCountry: details.shippingCountry,
      notes: details.notes,
      status: 'Confirmed — Concierge Review',
    };

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    return newOrder;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <StoreContext.Provider
      value={{
        cart,
        wishlist,
        user,
        orders,
        isCartOpen,
        isSearchOpen,
        toastMessage,
        setIsCartOpen,
        setIsSearchOpen,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
        registerUser,
        loginUser,
        logoutUser,
        placeOrder,
        showToast,
        cartCount,
        getProductById,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
};
