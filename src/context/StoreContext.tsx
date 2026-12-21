import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signOut,
  updateProfile as fbUpdateProfile,
} from 'firebase/auth';
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  setDoc,
} from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from '../lib/firebase';
import type {
  Banner,
  CartItem,
  Category,
  Coupon,
  Order,
  OrderItem,
  OrderStatus,
  Product,
  Review,
  UserProfile,
} from '../types';
import {
  SEED_BANNERS,
  SEED_CATEGORIES,
  SEED_COUPONS,
  SEED_ORDERS,
  SEED_PRODUCTS,
  SEED_REVIEWS,
} from '../data/seedData';
import { generateOrderCode } from '../utils/format';

export type DataMode = 'demo' | 'firebase';

interface ToastMessage {
  id: string;
  text: string;
  type: 'success' | 'error' | 'info';
}

interface StoreContextValue {
  dataMode: DataMode;
  setDataMode: (mode: DataMode) => void;
  products: Product[];
  categories: Category[];
  orders: Order[];
  coupons: Coupon[];
  reviews: Review[];
  banners: Banner[];
  lookbookImages: string[];
  cart: CartItem[];
  wishlist: string[];
  user: UserProfile | null;
  effectsEnabled: boolean;
  setEffectsEnabled: (v: boolean) => void;
  toasts: ToastMessage[];
  showToast: (text: string, type?: 'success' | 'error' | 'info') => void;
  // Cart actions
  addToCart: (product: Product, color: string, size: string, quantity?: number) => void;
  updateCartQuantity: (productId: string, color: string, size: string, quantity: number) => void;
  removeFromCart: (productId: string, color: string, size: string) => void;
  clearCart: () => void;
  cartCount: number;
  cartSubtotal: number;
  // Wishlist
  toggleWishlist: (productId: string) => void;
  // Auth
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, password: string, phone?: string) => Promise<boolean>;
  resetPassword: (email: string) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<UserProfile>) => void;
  // Orders
  placeOrder: (payload: {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    province: string;
    district: string;
    ward: string;
    note?: string;
    paymentMethod: 'COD' | 'BANK_TRANSFER';
    couponCode?: string;
  }) => { ok: boolean; order?: Order; error?: string };
  updateOrderStatus: (orderId: string, status: OrderStatus) => void;
  cancelOrder: (orderId: string) => boolean;
  // Admin CRUD
  addProduct: (product: Omit<Product, 'id' | 'createdAt'>) => void;
  updateProduct: (id: string, data: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  addCoupon: (coupon: Omit<Coupon, 'id'>) => void;
  deleteCoupon: (id: string) => void;
  addReview: (review: Omit<Review, 'id' | 'createdAt' | 'approved'>) => void;
  toggleReviewApproval: (id: string) => void;
  updateBanner: (id: string, data: Partial<Banner>) => void;
  updateCategoryImage: (id: string, image: string) => void;
  updateLookbookImage: (index: number, image: string) => void;
  resetDemoData: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

const STORAGE_KEYS = {
  PRODUCTS: 'nova_2027_v2_products',
  CATEGORIES: 'nova_2027_v2_categories',
  ORDERS: 'nova_2027_v2_orders',
  COUPONS: 'nova_2027_v2_coupons',
  REVIEWS: 'nova_2027_v2_reviews',
  BANNERS: 'nova_2027_v2_banners',
  CART: 'nova_2027_v2_cart',
  WISHLIST: 'nova_2027_v2_wishlist',
  USER: 'nova_2027_v2_user',
  USERS_DB: 'nova_2027_v2_users_db',
  MODE: 'nova_2027_v2_mode',
  EFFECTS: 'nova_2027_v2_effects',
  LOOKBOOK: 'nova_2027_v2_lookbook',
};

function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function saveJSON<T>(key: string, value: T): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore QuotaExceededError when large base64 images are stored
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [dataMode, setDataModeState] = useState<DataMode>('firebase');
  const [products, setProducts] = useState<Product[]>(() =>
    loadJSON<Product[]>(STORAGE_KEYS.PRODUCTS, SEED_PRODUCTS)
  );
  const [categories, setCategories] = useState<Category[]>(() =>
    loadJSON<Category[]>(STORAGE_KEYS.CATEGORIES, SEED_CATEGORIES)
  );
  const [lookbookImages, setLookbookImages] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.LOOKBOOK, [
      'https://cdn.hstatic.net/products/1000136076/ad_van_suong_hong_ung_1_7cb33e8cd3fa4f7da7a2dca9923188eb.png',
      'https://cdn.hstatic.net/products/1000136076/ad_van_suong_vang_1_c23e56cf3c5a4eb6af90e2133a9a2f3a.png',
      'https://cdn.hstatic.net/products/1000136076/ad_van_hoa_do_1_ad7e52e35c994669bda3b32a5e6f38b7.png',
      'https://cdn.hstatic.net/products/1000136076/ad_van_kieu_trang_kem_1_bcc4a40685b14690b86c1bc60999a4d0.png',
    ])
  );
  const [orders, setOrders] = useState<Order[]>(() =>
    loadJSON<Order[]>(STORAGE_KEYS.ORDERS, SEED_ORDERS)
  );
  const [coupons, setCoupons] = useState<Coupon[]>(() =>
    loadJSON<Coupon[]>(STORAGE_KEYS.COUPONS, SEED_COUPONS)
  );
  const [reviews, setReviews] = useState<Review[]>(() =>
    loadJSON<Review[]>(STORAGE_KEYS.REVIEWS, SEED_REVIEWS)
  );
  const [banners, setBanners] = useState<Banner[]>(() =>
    loadJSON<Banner[]>(STORAGE_KEYS.BANNERS, SEED_BANNERS)
  );
  const [cart, setCart] = useState<CartItem[]>(() =>
    loadJSON<CartItem[]>(STORAGE_KEYS.CART, [])
  );
  const [wishlist, setWishlist] = useState<string[]>(() =>
    loadJSON<string[]>(STORAGE_KEYS.WISHLIST, [])
  );
  const [user, setUser] = useState<UserProfile | null>(() =>
    loadJSON<UserProfile | null>(STORAGE_KEYS.USER, null)
  );
  const [effectsEnabled, setEffectsEnabledState] = useState<boolean>(() =>
    loadJSON<boolean>(STORAGE_KEYS.EFFECTS, true)
  );
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.PRODUCTS, products);
  }, [products]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.ORDERS, orders);
  }, [orders]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.COUPONS, coupons);
  }, [coupons]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.REVIEWS, reviews);
  }, [reviews]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.BANNERS, banners);
  }, [banners]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.CATEGORIES, categories);
  }, [categories]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.LOOKBOOK, lookbookImages);
  }, [lookbookImages]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.CART, cart);
  }, [cart]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.WISHLIST, wishlist);
  }, [wishlist]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.USER, user);
  }, [user]);

  useEffect(() => {
    saveJSON(STORAGE_KEYS.EFFECTS, effectsEnabled);
  }, [effectsEnabled]);

  // Sync products & site content (banners, categories, lookbook) from Cloud Firestore
  useEffect(() => {
    if (!isFirebaseConfigured) return;
    const unsubProducts = onSnapshot(
      collection(db, 'products'),
      (snap) => {
        if (!snap.empty) {
          const remoteProducts = snap.docs.map((d) => d.data() as Product);
          setProducts((prev) => {
            const map = new Map(prev.map((p) => [p.id, p]));
            remoteProducts.forEach((item) => map.set(item.id, item));
            return Array.from(map.values()).sort((a, b) =>
              b.createdAt.localeCompare(a.createdAt)
            );
          });
        }
      },
      () => {}
    );

    const unsubSettings = onSnapshot(
      doc(db, 'settings', 'site_content'),
      (snap) => {
        if (snap.exists()) {
          const data = snap.data() as {
            banners?: Banner[];
            categories?: Category[];
            lookbookImages?: string[];
          };
          if (data.banners) setBanners(data.banners);
          if (data.categories) setCategories(data.categories);
          if (data.lookbookImages) setLookbookImages(data.lookbookImages);
        }
      },
      () => {}
    );

    return () => {
      unsubProducts();
      unsubSettings();
    };
  }, []);

  const setDataMode = (mode: DataMode) => {
    if (mode === 'firebase' && !isFirebaseConfigured) {
      showToast('Chưa có cấu hình Firebase hợp lệ, đang dùng Demo Mode.', 'info');
      return;
    }
    setDataModeState(mode);
    localStorage.setItem(STORAGE_KEYS.MODE, JSON.stringify(mode));
    showToast(
      mode === 'firebase'
        ? 'Đã chuyển sang chế độ Firebase Cloud.'
        : 'Đã chuyển sang chế độ Demo Local.',
      'info'
    );
  };

  const setEffectsEnabled = (v: boolean) => {
    setEffectsEnabledState(v);
  };

  const showToast = (text: string, type: 'success' | 'error' | 'info' = 'success') => {
    const id = `${Date.now()}-${Math.random()}`;
    setToasts((prev) => [...prev, { id, text, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3200);
  };

  const addToCart = (product: Product, color: string, size: string, quantity = 1) => {
    if (product.stock <= 0) {
      showToast('Sản phẩm tạm hết hàng.', 'error');
      return;
    }
    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id && item.color === color && item.size === size
      );
      if (existingIndex > -1) {
        const updated = [...prev];
        const nextQty = Math.min(updated[existingIndex].quantity + quantity, product.stock);
        updated[existingIndex] = { ...updated[existingIndex], quantity: nextQty };
        return updated;
      }
      return [
        ...prev,
        {
          productId: product.id,
          sku: product.sku,
          name: product.name,
          image: product.images[0],
          color,
          size,
          price: product.salePrice,
          originalPrice: product.originalPrice,
          quantity: Math.min(quantity, product.stock),
          stock: product.stock,
        },
      ];
    });
    showToast(`Đã thêm "${product.name}" vào giỏ hàng!`, 'success');
  };

  const updateCartQuantity = (
    productId: string,
    color: string,
    size: string,
    quantity: number
  ) => {
    if (quantity <= 0) {
      removeFromCart(productId, color, size);
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.color === color && item.size === size
          ? { ...item, quantity: Math.min(quantity, item.stock) }
          : item
      )
    );
  };

  const removeFromCart = (productId: string, color: string, size: string) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(item.productId === productId && item.color === color && item.size === size)
      )
    );
    showToast('Đã xóa sản phẩm khỏi giỏ hàng.', 'info');
  };

  const clearCart = () => setCart([]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      const next = exists ? prev.filter((id) => id !== productId) : [...prev, productId];
      showToast(
        exists ? 'Đã bỏ khỏi danh sách yêu thích.' : 'Đã thêm vào danh sách yêu thích!',
        'info'
      );
      return next;
    });
  };

  const ADMIN_EMAIL = 'trongnghia@nsg.edu.vn';

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (fbUser) => {
      if (fbUser) {
        const cleanEmail = (fbUser.email || '').toLowerCase();
        setUser({
          id: fbUser.uid,
          name: fbUser.displayName || cleanEmail.split('@')[0] || 'Khách hàng NOVA',
          email: cleanEmail,
          role: cleanEmail === ADMIN_EMAIL ? 'admin' : 'customer',
          wishlist,
          createdAt: fbUser.metadata.creationTime || new Date().toISOString(),
        });
      }
    });
    return () => unsub();
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const cred = await signInWithEmailAndPassword(auth, cleanEmail, password);
      const isAdmin = cleanEmail === ADMIN_EMAIL;
      setUser({
        id: cred.user.uid,
        name: cred.user.displayName || (isAdmin ? 'Admin Trọng Nghĩa' : cleanEmail.split('@')[0]),
        email: cleanEmail,
        role: isAdmin ? 'admin' : 'customer',
        wishlist,
        createdAt: cred.user.metadata.creationTime || new Date().toISOString(),
      });
      showToast(`Đăng nhập thành công (${cleanEmail})`, 'success');
      return true;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
        showToast('Email hoặc mật khẩu không đúng.', 'error');
        return false;
      }
      showToast('Đăng nhập thất bại: ' + (code || 'Vui lòng thử lại.'), 'error');
      return false;
    }
  };

  const register = async (
    name: string,
    email: string,
    password: string,
    phone?: string
  ): Promise<boolean> => {
    const cleanEmail = email.trim().toLowerCase();
    try {
      const cred = await createUserWithEmailAndPassword(auth, cleanEmail, password);
      await fbUpdateProfile(cred.user, { displayName: name.trim() });
      const newUser: UserProfile = {
        id: cred.user.uid,
        name: name.trim(),
        email: cleanEmail,
        phone,
        role: cleanEmail === ADMIN_EMAIL ? 'admin' : 'customer',
        wishlist,
        createdAt: new Date().toISOString(),
      };
      setUser(newUser);
      showToast('Đăng ký tài khoản thành công!', 'success');
      return true;
    } catch (err: unknown) {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/email-already-in-use') {
        showToast('Email này đã được đăng ký.', 'error');
      } else if (code === 'auth/weak-password') {
        showToast('Mật khẩu phải có ít nhất 6 ký tự.', 'error');
      } else {
        showToast('Đăng ký thất bại: ' + (code || 'Vui lòng thử lại.'), 'error');
      }
      return false;
    }
  };

  const resetPassword = async (email: string): Promise<boolean> => {
    try {
      await sendPasswordResetEmail(auth, email.trim().toLowerCase());
      showToast('Đã gửi email khôi phục mật khẩu!', 'success');
      return true;
    } catch {
      showToast('Không thể gửi email khôi phục. Kiểm tra lại địa chỉ email.', 'error');
      return false;
    }
  };

  const logout = () => {
    signOut(auth).catch(() => {});
    setUser(null);
    showToast('Đã đăng xuất.', 'info');
  };

  const updateProfile = (data: Partial<UserProfile>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    showToast('Đã cập nhật thông tin cá nhân.', 'success');
  };

  // Server-side-equivalent validation: recompute prices & check stock from authoritative product list
  const placeOrder: StoreContextValue['placeOrder'] = (payload) => {
    if (cart.length === 0) {
      return { ok: false, error: 'Giỏ hàng của bạn đang trống.' };
    }

    const validatedItems: OrderItem[] = [];
    let authoritativeSubtotal = 0;

    for (const cartItem of cart) {
      const dbProduct = products.find((p) => p.id === cartItem.productId);
      if (!dbProduct) {
        return { ok: false, error: `Sản phẩm ${cartItem.name} không còn tồn tại.` };
      }
      if (dbProduct.stock < cartItem.quantity) {
        return {
          ok: false,
          error: `Sản phẩm "${dbProduct.name}" chỉ còn ${dbProduct.stock} sản phẩm trong kho.`,
        };
      }
      const lineTotal = dbProduct.salePrice * cartItem.quantity;
      authoritativeSubtotal += lineTotal;
      validatedItems.push({
        productId: dbProduct.id,
        sku: dbProduct.sku,
        name: dbProduct.name,
        image: dbProduct.images[0],
        color: cartItem.color,
        size: cartItem.size,
        price: dbProduct.salePrice,
        quantity: cartItem.quantity,
      });
    }

    let discount = 0;
    let appliedCode: string | undefined;
    if (payload.couponCode) {
      const coupon = coupons.find(
        (c) => c.code.toUpperCase() === payload.couponCode?.trim().toUpperCase() && c.active
      );
      if (coupon && authoritativeSubtotal >= coupon.minOrder) {
        discount = Math.min(
          Math.round((authoritativeSubtotal * coupon.discountPercent) / 100),
          coupon.maxDiscount
        );
        appliedCode = coupon.code;
      }
    }

    const shippingFee = authoritativeSubtotal >= 2000000 ? 0 : 35000;
    const total = Math.max(0, authoritativeSubtotal - discount + shippingFee);

    const newOrder: Order = {
      id: `ord-${Date.now()}`,
      orderCode: generateOrderCode(),
      userId: user?.id,
      customerName: payload.customerName,
      phone: payload.phone,
      email: payload.email,
      address: payload.address,
      province: payload.province,
      district: payload.district,
      ward: payload.ward,
      note: payload.note,
      paymentMethod: payload.paymentMethod,
      items: validatedItems,
      subtotal: authoritativeSubtotal,
      discount,
      couponCode: appliedCode,
      shippingFee,
      total,
      status: 'pending',
      createdAt: new Date().toISOString(),
    };

    // Deduct stock
    setProducts((prev) =>
      prev.map((p) => {
        const ordered = validatedItems
          .filter((i) => i.productId === p.id)
          .reduce((s, i) => s + i.quantity, 0);
        if (ordered === 0) return p;
        const nextStock = Math.max(0, p.stock - ordered);
        return {
          ...p,
          stock: nextStock,
          status: nextStock === 0 ? 'out_of_stock' : p.status,
        };
      })
    );

    setOrders((prev) => [newOrder, ...prev]);
    clearCart();
    showToast(`Đặt hàng thành công! Mã đơn: ${newOrder.orderCode}`, 'success');
    return { ok: true, order: newOrder };
  };

  const updateOrderStatus = (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)));
    showToast('Đã cập nhật trạng thái đơn hàng.', 'success');
  };

  const cancelOrder = (orderId: string): boolean => {
    const target = orders.find((o) => o.id === orderId);
    if (!target || (target.status !== 'pending' && target.status !== 'confirmed')) {
      showToast('Không thể hủy đơn hàng đã giao hoặc đang vận chuyển.', 'error');
      return false;
    }
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'cancelled' } : o))
    );
    showToast('Đã hủy đơn hàng thành công.', 'info');
    return true;
  };

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: `prod-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setProducts((prev) => [newProduct, ...prev]);
    if (isFirebaseConfigured) {
      setDoc(doc(db, 'products', newProduct.id), JSON.parse(JSON.stringify(newProduct))).catch(
        (err) => showToast(`Lỗi lưu Cloud: ${err.message}`, 'error')
      );
    }
    showToast(`Đã thêm sản phẩm "${newProduct.name}".`, 'success');
  };

  const updateProduct = (id: string, data: Partial<Product>) => {
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id !== id) return p;
        const updated = { ...p, ...data };
        if (isFirebaseConfigured) {
          setDoc(doc(db, 'products', id), JSON.parse(JSON.stringify(updated))).catch((err) =>
            showToast(`Lỗi lưu Cloud: ${err.message}`, 'error')
          );
        }
        return updated;
      })
    );
    showToast('Đã cập nhật sản phẩm.', 'success');
  };

  const deleteProduct = (id: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== id));
    if (isFirebaseConfigured) {
      deleteDoc(doc(db, 'products', id)).catch(() => {});
    }
    showToast('Đã xóa sản phẩm.', 'info');
  };

  const addCoupon = (couponData: Omit<Coupon, 'id'>) => {
    setCoupons((prev) => [{ ...couponData, id: `coup-${Date.now()}` }, ...prev]);
    showToast(`Đã tạo mã giảm giá ${couponData.code}.`, 'success');
  };

  const deleteCoupon = (id: string) => {
    setCoupons((prev) => prev.filter((c) => c.id !== id));
    showToast('Đã xóa mã giảm giá.', 'info');
  };

  const addReview = (reviewData: Omit<Review, 'id' | 'createdAt' | 'approved'>) => {
    const newRev: Review = {
      ...reviewData,
      id: `rev-${Date.now()}`,
      createdAt: new Date().toISOString(),
      approved: true,
    };
    setReviews((prev) => [newRev, ...prev]);
    showToast('Cảm ơn bạn đã gửi đánh giá!', 'success');
  };

  const toggleReviewApproval = (id: string) => {
    setReviews((prev) =>
      prev.map((r) => (r.id === id ? { ...r, approved: !r.approved } : r))
    );
  };

  const updateBanner = (id: string, data: Partial<Banner>) => {
    setBanners((prev) => {
      const next = prev.map((b) => (b.id === id ? { ...b, ...data } : b));
      if (isFirebaseConfigured) {
        setDoc(doc(db, 'settings', 'site_content'), { banners: next }, { merge: true }).catch(() => {});
      }
      return next;
    });
    showToast('Đã cập nhật Banner trang chủ!', 'success');
  };

  const updateCategoryImage = (id: string, image: string) => {
    setCategories((prev) => {
      const next = prev.map((c) => (c.id === id ? { ...c, image } : c));
      if (isFirebaseConfigured) {
        setDoc(doc(db, 'settings', 'site_content'), { categories: next }, { merge: true }).catch(() => {});
      }
      return next;
    });
    showToast('Đã cập nhật ảnh bộ sưu tập!', 'success');
  };

  const updateLookbookImage = (index: number, image: string) => {
    setLookbookImages((prev) => {
      const next = prev.map((img, i) => (i === index ? image : img));
      if (isFirebaseConfigured) {
        setDoc(doc(db, 'settings', 'site_content'), { lookbookImages: next }, { merge: true }).catch(() => {});
      }
      return next;
    });
    showToast('Đã cập nhật ảnh Lookbook!', 'success');
  };

  const resetDemoData = () => {
    setProducts(SEED_PRODUCTS);
    setOrders(SEED_ORDERS);
    setCoupons(SEED_COUPONS);
    setReviews(SEED_REVIEWS);
    showToast('Đã khôi phục dữ liệu mẫu Tết 2027.', 'info');
  };

  return (
    <StoreContext.Provider
      value={{
        dataMode,
        setDataMode,
        products,
        categories,
        orders,
        coupons,
        reviews,
        banners,
        lookbookImages,
        cart,
        wishlist,
        user,
        effectsEnabled,
        setEffectsEnabled,
        toasts,
        showToast,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartCount,
        cartSubtotal,
        toggleWishlist,
        login,
        register,
        resetPassword,
        logout,
        updateProfile,
        placeOrder,
        updateOrderStatus,
        cancelOrder,
        addProduct,
        updateProduct,
        deleteProduct,
        addCoupon,
        deleteCoupon,
        addReview,
        toggleReviewApproval,
        updateBanner,
        updateCategoryImage,
        updateLookbookImage,
        resetDemoData,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
