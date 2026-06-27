import { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { cartApi } from '../api/cart';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { isAuthenticated } = useAuth();
  const [cart, setCart] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  const refreshCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart(null);
      return;
    }
    setIsLoading(true);
    try {
      const { data } = await cartApi.get();
      setCart(data);
    } catch {
      setCart(null);
    } finally {
      setIsLoading(false);
    }
  }, [isAuthenticated]);

  useEffect(() => {
    refreshCart();
  }, [refreshCart]);

  const addToCart = useCallback(async ({ variant_id, size_id, quantity }) => {
    setError(null);
    try {
      const { data } = await cartApi.add({ variant_id, size_id, quantity });
      await refreshCart();
      return { success: true, data };
    } catch (err) {
      const message = err.response?.data?.message || 'حدث خطأ أثناء الإضافة للسلة';
      setError(message);
      return { success: false, message };
    }
  }, [refreshCart]);

  const updateQuantity = useCallback(async (itemId, quantity) => {
    setError(null);
    try {
      await cartApi.updateItem(itemId, { quantity });
      await refreshCart();
      return { success: true };
    } catch (err) {
      const message = err.response?.data?.message || 'حدث خطأ أثناء تحديث الكمية';
      setError(message);
      return { success: false, message };
    }
  }, [refreshCart]);

  const removeItem = useCallback(async (itemId) => {
    try {
      await cartApi.removeItem(itemId);
      await refreshCart();
    } catch {
      // تجاهل بصمت — السلة ستبقى كما كانت لو فشل الحذف
    }
  }, [refreshCart]);

  const clearCart = useCallback(async () => {
    try {
      await cartApi.clear();
      await refreshCart();
    } catch {
      // تجاهل بصمت
    }
  }, [refreshCart]);

  const itemCount = cart?.cart?.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  return (
    <CartContext.Provider
      value={{
        cart: cart?.cart,
        total: cart?.total ?? 0,
        itemCount,
        isLoading,
        error,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        refreshCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
