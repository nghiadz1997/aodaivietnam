import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Tag,
  MessageSquare,
  Plus,
  Trash2,
  Database,
  Upload,
  Pencil,
  ShieldCheck,
  X,
  Check,
  Image as ImageIcon,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { useStore } from '../context/StoreContext';
import { formatDateVN, formatVND, normalizeImageUrl, compressImageFile } from '../utils/format';
import { SEED_CATEGORIES } from '../data/seedData';
import type { CategorySlug, OrderStatus, Product } from '../types';

const REVENUE_DATA = [
  { month: 'T8', revenue: 42000000 },
  { month: 'T9', revenue: 58000000 },
  { month: 'T10', revenue: 75000000 },
  { month: 'T11', revenue: 112000000 },
  { month: 'T12', revenue: 168000000 },
  { month: 'T1 (Tết)', revenue: 245000000 },
];

const ADMIN_EMAIL = 'trongnghia@nsg.edu.vn';

export const AdminPage: React.FC = () => {
  const {
    user,
    login,
    logout,
    products,
    categories,
    orders,
    coupons,
    reviews,
    banners,
    lookbookImages,
    updateOrderStatus,
    addProduct,
    updateProduct,
    deleteProduct,
    addCoupon,
    deleteCoupon,
    toggleReviewApproval,
    updateBanner,
    updateCategoryImage,
    updateLookbookImage,
    showToast,
  } = useStore();

  const [adminEmail, setAdminEmail] = useState(ADMIN_EMAIL);
  const [adminPassword, setAdminPassword] = useState('');
  const [loggingIn, setLoggingIn] = useState(false);

  const [tab, setTab] = useState<
    'dashboard' | 'products' | 'orders' | 'coupons' | 'reviews' | 'banners'
  >('dashboard');
  const [adminCatFilter, setAdminCatFilter] = useState<'all' | CategorySlug>('all');
  const [showAddProduct, setShowAddProduct] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  // Add Product Form State
  const [pName, setPName] = useState('');
  const [pCategory, setPCategory] = useState<CategorySlug>('ao-dai-nu');
  const [pOrigPrice, setPOrigPrice] = useState(3200000);
  const [pSalePrice, setPSalePrice] = useState(2490000);
  const [pStock, setPStock] = useState(20);
  const [pMaterial, setPMaterial] = useState('Lụa tơ tằm Bảo Lộc');
  const [pImage, setPImage] = useState(
    'https://images.unsplash.com/photo-1583391733956-6c78276477e2?auto=format&fit=crop&w=800&q=80'
  );
  const [pExtraImages, setPExtraImages] = useState('');

  // Edit Product State
  const [editName, setEditName] = useState('');
  const [editCategory, setEditCategory] = useState<CategorySlug>('ao-dai-nu');
  const [editOrigPrice, setEditOrigPrice] = useState(0);
  const [editSalePrice, setEditSalePrice] = useState(0);
  const [editStock, setEditStock] = useState(0);
  const [editMaterial, setEditMaterial] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editImage, setEditImage] = useState('');
  const [editExtraImages, setEditExtraImages] = useState('');

  // Banner Edit State
  const heroBanner = banners[0];
  const [bTitle, setBTitle] = useState(heroBanner?.title || '');
  const [bSubtitle, setBSubtitle] = useState(heroBanner?.subtitle || '');
  const [bImage, setBImage] = useState(heroBanner?.image || '');
  const [bImage2, setBImage2] = useState(banners[1]?.image || '');
  const [bImage3, setBImage3] = useState(banners[2]?.image || '');

  // Add Coupon Form State
  const [cCode, setCCode] = useState('');
  const [cPercent, setCPercent] = useState(15);
  const [cMax, setCMax] = useState(500000);

  const isAuthorizedAdmin = user?.email?.toLowerCase() === ADMIN_EMAIL;

  const handleAdminLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (adminEmail.trim().toLowerCase() !== ADMIN_EMAIL) {
      showToast(`Chỉ tài khoản ${ADMIN_EMAIL} mới có quyền quản trị.`, 'error');
      return;
    }
    setLoggingIn(true);
    await login(adminEmail, adminPassword);
    setLoggingIn(false);
  };

  if (!isAuthorizedAdmin) {
    return (
      <div className="mx-auto max-w-md px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl border border-[#D4AF37]/40 bg-white p-8 shadow-xl"
        >
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#A50021]/10 text-[#A50021]">
            <ShieldCheck className="h-7 w-7" />
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
              NOVA ÁO DÀI • ADMIN PORTAL
            </p>
            <h1 className="mt-1 font-serif text-2xl font-bold text-[#2A1810]">
              Đăng Nhập Quản Trị
            </h1>
            <p className="mt-1 text-xs text-[#6B5344]">
              Xác thực qua Firebase Authentication
            </p>
          </div>

          <form onSubmit={handleAdminLogin} className="mt-6 space-y-4">
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Email Quản Trị</label>
              <input
                type="email"
                required
                value={adminEmail}
                onChange={(e) => setAdminEmail(e.target.value)}
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <div>
              <label className="text-xs font-semibold text-[#2A1810]">Mật khẩu</label>
              <input
                type="password"
                required
                value={adminPassword}
                onChange={(e) => setAdminPassword(e.target.value)}
                placeholder="Nhập mật khẩu Firebase Auth"
                className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
            <button
              type="submit"
              disabled={loggingIn}
              className="w-full rounded-full bg-[#A50021] py-3 text-sm font-bold text-white transition hover:bg-[#D71920] disabled:opacity-60"
            >
              {loggingIn ? 'Đang xác thực...' : 'ĐĂNG NHẬP ADMIN'}
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  const totalRevenue = orders
    .filter((o) => o.status !== 'cancelled')
    .reduce((sum, o) => sum + o.total, 0);

  const uniqueCustomers = new Set(orders.map((o) => o.email)).size;

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const compressed = await compressImageFile(file);
      setPImage(compressed);
      showToast('Đã tải & tối ưu ảnh sản phẩm!', 'success');
    } catch {
      showToast('Không thể đọc file ảnh này.', 'error');
    }
  };

  const handleCreateProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const catNames: Record<CategorySlug, string> = {
      'ao-dai-nu': 'Áo dài nữ',
      'ao-dai-nam': 'Áo dài nam',
      'ao-dai-gia-dinh': 'Áo dài gia đình',
      'ao-dai-cach-tan': 'Áo dài cách tân',
      'ao-dai-tre-em': 'Áo dài trẻ em',
    };
    addProduct({
      sku: `NOVA-27-${Math.floor(100 + Math.random() * 900)}`,
      name: pName,
      slug: pName.toLowerCase().replace(/\s+/g, '-'),
      category: pCategory,
      categoryName: catNames[pCategory],
      originalPrice: pOrigPrice,
      salePrice: pSalePrice,
      discountPercent: Math.max(
        0,
        Math.round(((pOrigPrice - pSalePrice) / pOrigPrice) * 100)
      ),
      description: 'Thiết kế mới trong bộ sưu tập Tết Sum Vầy 2027.',
      material: pMaterial,
      colors: ['Đỏ ruby', 'Vàng kim'],
      sizes: ['S', 'M', 'L', 'XL', 'XXL'],
      stock: pStock,
      rating: 5.0,
      reviewCount: 0,
      status: 'active',
      images: [
        normalizeImageUrl(pImage),
        ...pExtraImages
          .split(/[\n,]+/)
          .map((s) => normalizeImageUrl(s))
          .filter(Boolean),
      ].slice(0, 5),
      isNew: true,
    });
    setPName('');
    setPExtraImages('');
    setShowAddProduct(false);
  };

  const openEditModal = (p: Product) => {
    setEditingProduct(p);
    setEditName(p.name);
    setEditCategory(p.category);
    setEditOrigPrice(p.originalPrice);
    setEditSalePrice(p.salePrice);
    setEditStock(p.stock);
    setEditMaterial(p.material);
    setEditDescription(p.description);
    setEditImage(p.images[0] || '');
    setEditExtraImages(p.images.slice(1).join('\n'));
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProduct) return;
    const discountPercent = Math.max(
      0,
      Math.round(((editOrigPrice - editSalePrice) / editOrigPrice) * 100)
    );
    const allImages = [
      normalizeImageUrl(editImage),
      ...editExtraImages
        .split(/[\n,]+/)
        .map((s) => normalizeImageUrl(s))
        .filter(Boolean),
    ]
      .filter(Boolean)
      .slice(0, 5);

    const catNames: Record<CategorySlug, string> = {
      'ao-dai-nu': 'Áo dài nữ',
      'ao-dai-nam': 'Áo dài nam',
      'ao-dai-gia-dinh': 'Áo dài gia đình',
      'ao-dai-cach-tan': 'Áo dài cách tân',
      'ao-dai-tre-em': 'Áo dài trẻ em',
    };

    updateProduct(editingProduct.id, {
      name: editName,
      category: editCategory,
      categoryName: catNames[editCategory],
      originalPrice: editOrigPrice,
      salePrice: editSalePrice,
      discountPercent,
      stock: editStock,
      material: editMaterial,
      description: editDescription,
      images: allImages.length > 0 ? allImages : editingProduct.images,
      status: editStock > 0 ? 'active' : 'out_of_stock',
    });
    setEditingProduct(null);
  };

  const handleCreateCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cCode.trim()) return;
    addCoupon({
      code: cCode.trim().toUpperCase(),
      discountPercent: cPercent,
      maxDiscount: cMax,
      minOrder: 1000000,
      active: true,
      description: `Giảm ${cPercent}% tối đa ${formatVND(cMax)}`,
    });
    setCCode('');
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/40 bg-[#2A1810] p-6 text-[#FFF8EE]"
      >
        <div>
          <p className="text-xs font-semibold tracking-[0.25em] text-[#D4AF37] uppercase">
            NOVA ÁO DÀI • ADMIN PORTAL ({user?.email})
          </p>
          <h1 className="mt-1 font-serif text-2xl font-bold sm:text-3xl">
            Quản Trị Hệ Thống
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-2 rounded-full border border-[#D4AF37]/50 bg-black/30 px-4 py-2 text-xs">
            <Database className="h-4 w-4 text-[#D4AF37]" />
            <span>
              Cơ sở dữ liệu: <strong className="text-[#D4AF37]">Firebase Cloud</strong>
            </span>
          </div>
          <button
            onClick={logout}
            className="rounded-full bg-[#A50021] px-4 py-2 text-xs font-semibold text-white hover:bg-[#D71920]"
          >
            Đăng xuất
          </button>
        </div>
      </motion.div>

      {/* Nav Tabs */}
      <div className="mt-6 flex flex-wrap gap-2">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'products', label: `Sản phẩm (${products.length})`, icon: Package },
          { id: 'orders', label: `Đơn hàng (${orders.length})`, icon: ShoppingCart },
          { id: 'coupons', label: `Mã giảm giá (${coupons.length})`, icon: Tag },
          { id: 'reviews', label: `Đánh giá (${reviews.length})`, icon: MessageSquare },
          { id: 'banners', label: 'Banner & Giao diện', icon: ImageIcon },
        ].map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => setTab(item.id as typeof tab)}
              className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-bold transition ${
                tab === item.id
                  ? 'bg-[#A50021] text-white shadow'
                  : 'border border-[#D4AF37]/30 bg-white text-[#2A1810] hover:bg-[#F5EBD9]'
              }`}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* DASHBOARD TAB */}
      {tab === 'dashboard' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mt-8 space-y-8"
        >
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#6B5344]">Tổng doanh thu</p>
              <p className="mt-2 font-serif text-2xl font-bold text-[#A50021]">
                {formatVND(totalRevenue)}
              </p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#6B5344]">Tổng đơn hàng</p>
              <p className="mt-2 font-serif text-2xl font-bold text-[#2A1810]">
                {orders.length}
              </p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#6B5344]">Khách hàng</p>
              <p className="mt-2 font-serif text-2xl font-bold text-[#2A1810]">
                {uniqueCustomers}
              </p>
            </div>
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-5 shadow-sm">
              <p className="text-xs font-semibold text-[#6B5344]">Tổng sản phẩm</p>
              <p className="mt-2 font-serif text-2xl font-bold text-[#2A1810]">
                {products.length}
              </p>
            </div>
          </div>

          <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-[#2A1810]">
              Biểu Đồ Doanh Thu Chiến Dịch Tết 2027
            </h2>
            <div className="mt-4 h-72 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F5EBD9" />
                  <XAxis dataKey="month" stroke="#6B5344" fontSize={12} />
                  <YAxis
                    stroke="#6B5344"
                    fontSize={12}
                    tickFormatter={(v) => `${v / 1000000}M`}
                  />
                  <Tooltip formatter={(val) => formatVND(Number(val))} />
                  <Area
                    type="monotone"
                    dataKey="revenue"
                    stroke="#A50021"
                    fill="#F4B6C2"
                    strokeWidth={2.5}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </motion.div>
      )}

      {/* PRODUCTS TAB */}
      {tab === 'products' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-8">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-1.5">
              {[
                { slug: 'all', label: 'Tất cả' },
                { slug: 'ao-dai-nu', label: 'Áo dài nữ' },
                { slug: 'ao-dai-nam', label: 'Áo dài nam' },
                { slug: 'ao-dai-cach-tan', label: 'Áo dài cách tân' },
                { slug: 'ao-dai-tre-em', label: 'Áo dài trẻ em' },
                { slug: 'ao-dai-gia-dinh', label: 'Áo dài gia đình' },
              ].map((cat) => (
                <button
                  key={cat.slug}
                  onClick={() => setAdminCatFilter(cat.slug as 'all' | CategorySlug)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    adminCatFilter === cat.slug
                      ? 'bg-[#2A1810] text-[#D4AF37]'
                      : 'border border-[#D4AF37]/30 bg-white text-[#2A1810] hover:bg-[#F5EBD9]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowAddProduct(!showAddProduct)}
              className="inline-flex items-center gap-2 rounded-full bg-[#A50021] px-5 py-2.5 text-xs font-bold text-white hover:bg-[#D71920]"
            >
              <Plus className="h-4 w-4" /> Thêm sản phẩm mới
            </button>
          </div>

          <AnimatePresence>
            {showAddProduct && (
              <motion.form
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                onSubmit={handleCreateProduct}
                className="mb-6 grid grid-cols-1 gap-4 overflow-hidden rounded-2xl border border-[#D4AF37]/40 bg-white p-6 sm:grid-cols-2"
              >
                <input
                  type="text"
                  required
                  value={pName}
                  onChange={(e) => setPName(e.target.value)}
                  placeholder="Tên sản phẩm (vd: Áo Dài Xuân Mai)"
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
                <select
                  value={pCategory}
                  onChange={(e) => setPCategory(e.target.value as CategorySlug)}
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                >
                  <option value="ao-dai-nu">Áo dài nữ</option>
                  <option value="ao-dai-nam">Áo dài nam</option>
                  <option value="ao-dai-gia-dinh">Áo dài gia đình</option>
                  <option value="ao-dai-cach-tan">Áo dài cách tân</option>
                  <option value="ao-dai-tre-em">Áo dài trẻ em</option>
                </select>
                <input
                  type="number"
                  value={pOrigPrice}
                  onChange={(e) => setPOrigPrice(Number(e.target.value))}
                  placeholder="Giá gốc (VNĐ)"
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
                <input
                  type="number"
                  value={pSalePrice}
                  onChange={(e) => setPSalePrice(Number(e.target.value))}
                  placeholder="Giá khuyến mãi (VNĐ)"
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
                <input
                  type="text"
                  value={pMaterial}
                  onChange={(e) => setPMaterial(e.target.value)}
                  placeholder="Chất liệu"
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />
                <input
                  type="number"
                  value={pStock}
                  onChange={(e) => setPStock(Number(e.target.value))}
                  placeholder="Tồn kho"
                  className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                />

                <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row sm:items-center">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#FFF8EE] px-4 py-2 text-xs font-semibold text-[#A50021] hover:bg-[#F5EBD9]">
                    <Upload className="h-4 w-4" />
                    <span>Chọn ảnh từ máy</span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  <input
                    type="url"
                    value={pImage}
                    onChange={(e) => setPImage(e.target.value)}
                    placeholder="Ảnh chính (URL hoặc link Google Drive)..."
                    className="flex-1 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
                  />
                </div>
                <div className="space-y-2 sm:col-span-2">
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#FFF8EE] px-4 py-2 text-xs font-semibold text-[#A50021] hover:bg-[#F5EBD9]">
                    <Upload className="h-4 w-4" />
                    <span>Chọn 2–4 ảnh phụ từ máy (tự nén lưu Cloud)</span>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      className="hidden"
                      onChange={async (e) => {
                        const files = Array.from(e.target.files || []).slice(0, 4);
                        if (files.length === 0) return;
                        const compressed = await Promise.all(
                          files.map((f) => compressImageFile(f, 700, 0.7))
                        );
                        setPExtraImages(compressed.join('\n'));
                        showToast(`Đã tải ${compressed.length} ảnh phụ!`, 'success');
                      }}
                    />
                  </label>
                  <textarea
                    rows={2}
                    value={pExtraImages}
                    onChange={(e) => setPExtraImages(e.target.value)}
                    placeholder="Hoặc dán 2-4 link ảnh phụ (tùy chọn)..."
                    className="w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-xs"
                  />
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-[#A50021] py-2.5 text-xs font-bold text-white sm:col-span-2"
                >
                  Lưu & Đăng bán sản phẩm
                </button>
              </motion.form>
            )}
          </AnimatePresence>

          <div className="overflow-x-auto rounded-2xl border border-[#D4AF37]/30 bg-white">
            <table className="w-full text-left text-xs">
              <thead className="border-b border-[#F5EBD9] bg-[#FFF8EE] text-[#6B5344] uppercase">
                <tr>
                  <th className="p-4">Sản phẩm</th>
                  <th className="p-4">Danh mục</th>
                  <th className="p-4">Giá gốc</th>
                  <th className="p-4">Giá bán</th>
                  <th className="p-4">Tồn kho</th>
                  <th className="p-4 text-right">Thao tác</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5EBD9]">
                {products
                  .filter((p) => adminCatFilter === 'all' || p.category === adminCatFilter)
                  .map((p) => (
                  <tr key={p.id} className="hover:bg-[#FFF8EE]/50">
                    <td className="flex items-center gap-3 p-4">
                      <img
                        src={p.images[0]}
                        alt=""
                        className="h-12 w-10 rounded-lg object-cover"
                      />
                      <div>
                        <p className="font-bold text-[#2A1810]">{p.name}</p>
                        <p className="text-[11px] text-[#6B5344]">{p.sku}</p>
                      </div>
                    </td>
                    <td className="p-4">{p.categoryName}</td>
                    <td className="p-4 text-[#6B5344] line-through">
                      {formatVND(p.originalPrice)}
                    </td>
                    <td className="p-4 font-bold text-[#A50021]">
                      {formatVND(p.salePrice)}
                    </td>
                    <td className="p-4">{p.stock}</td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => openEditModal(p)}
                        title="Điều chỉnh giá & tồn kho"
                        className="mr-1 rounded-lg p-2 text-[#A50021] hover:bg-[#FFF8EE]"
                      >
                        <Pencil className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => deleteProduct(p.id)}
                        title="Xóa sản phẩm"
                        className="rounded-lg p-2 text-red-600 hover:bg-red-50"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}

      {/* Edit Price & Stock Modal */}
      <AnimatePresence>
        {editingProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
          >
            <motion.form
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onSubmit={handleSaveEdit}
              className="w-full max-w-md rounded-2xl border border-[#D4AF37]/40 bg-white p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-[#F5EBD9] pb-3">
                <h3 className="font-serif text-xl font-bold text-[#2A1810]">
                  Điều Chỉnh Giá & Tồn Kho
                </h3>
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-full p-1 text-[#6B5344] hover:bg-[#F5EBD9]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
              <div className="mt-4 space-y-3">
                <div>
                  <label className="text-xs font-semibold">Tên sản phẩm</label>
                  <input
                    type="text"
                    required
                    value={editName}
                    onChange={(e) => setEditName(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Danh mục</label>
                  <select
                    value={editCategory}
                    onChange={(e) => setEditCategory(e.target.value as CategorySlug)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  >
                    <option value="ao-dai-nu">Áo dài nữ</option>
                    <option value="ao-dai-nam">Áo dài nam</option>
                    <option value="ao-dai-gia-dinh">Áo dài gia đình</option>
                    <option value="ao-dai-cach-tan">Áo dài cách tân</option>
                    <option value="ao-dai-tre-em">Áo dài trẻ em</option>
                  </select>
                </div>
                <div>
                  <label className="text-xs font-semibold">Giá gốc (VNĐ)</label>
                  <input
                    type="number"
                    required
                    value={editOrigPrice}
                    onChange={(e) => setEditOrigPrice(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Giá bán khuyến mãi (VNĐ)</label>
                  <input
                    type="number"
                    required
                    value={editSalePrice}
                    onChange={(e) => setEditSalePrice(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Số lượng tồn kho</label>
                  <input
                    type="number"
                    required
                    value={editStock}
                    onChange={(e) => setEditStock(Number(e.target.value))}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Chất liệu</label>
                  <input
                    type="text"
                    value={editMaterial}
                    onChange={(e) => setEditMaterial(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Mô tả sản phẩm</label>
                  <textarea
                    rows={2}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-xs"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold">Hình ảnh sản phẩm (URL hoặc tải lên)</label>
                  <div className="mt-1 flex items-center gap-2">
                    <label className="cursor-pointer rounded-xl border border-[#D4AF37]/50 bg-[#FFF8EE] px-3 py-2 text-xs font-semibold text-[#A50021]">
                      Chọn ảnh
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          const compressed = await compressImageFile(file);
                          setEditImage(compressed);
                        }}
                      />
                    </label>
                    <input
                      type="url"
                      value={editImage}
                      onChange={(e) => setEditImage(e.target.value)}
                      placeholder="Link ảnh chính (hỗ trợ Google Drive)"
                      className="flex-1 rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-xs"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold">
                    Ảnh phụ (chọn nhiều ảnh từ máy hoặc dán URL)
                  </label>
                  <div className="mt-1 mb-1.5">
                    <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#D4AF37]/50 bg-[#FFF8EE] px-3 py-1.5 text-xs font-semibold text-[#A50021]">
                      <Upload className="h-3.5 w-3.5" />
                      <span>Chọn 2–4 ảnh phụ từ máy</span>
                      <input
                        type="file"
                        multiple
                        accept="image/*"
                        className="hidden"
                        onChange={async (e) => {
                          const files = Array.from(e.target.files || []).slice(0, 4);
                          if (files.length === 0) return;
                          const compressed = await Promise.all(
                            files.map((f) => compressImageFile(f, 700, 0.7))
                          );
                          setEditExtraImages(compressed.join('\n'));
                          showToast(`Đã tải ${compressed.length} ảnh phụ!`, 'success');
                        }}
                      />
                    </label>
                  </div>
                  <textarea
                    rows={2}
                    value={editExtraImages}
                    onChange={(e) => setEditExtraImages(e.target.value)}
                    placeholder="Dữ liệu ảnh phụ..."
                    className="w-full rounded-xl border border-[#D4AF37]/40 px-3 py-2 text-xs"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setEditingProduct(null)}
                  className="rounded-full border border-[#D4AF37]/40 px-5 py-2 text-xs font-semibold"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#A50021] px-5 py-2 text-xs font-bold text-white"
                >
                  <Check className="h-3.5 w-3.5" /> Lưu thay đổi
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ORDERS TAB */}
      {tab === 'orders' && (
        <div className="mt-8 space-y-4">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#D4AF37]/30 bg-white p-5"
            >
              <div>
                <p className="font-mono text-sm font-bold text-[#A50021]">{o.orderCode}</p>
                <p className="text-xs text-[#2A1810]">
                  <strong>{o.customerName}</strong> • {o.phone}
                </p>
                <p className="text-xs text-[#6B5344]">{formatDateVN(o.createdAt)}</p>
              </div>
              <div className="flex items-center gap-4">
                <span className="text-sm font-bold text-[#A50021]">
                  {formatVND(o.total)}
                </span>
                <select
                  value={o.status}
                  onChange={(e) =>
                    updateOrderStatus(o.id, e.target.value as OrderStatus)
                  }
                  className="rounded-xl border border-[#D4AF37]/50 bg-[#FFF8EE] px-3 py-1.5 text-xs font-semibold"
                >
                  <option value="pending">Chờ xác nhận</option>
                  <option value="confirmed">Đã xác nhận</option>
                  <option value="shipping">Đang giao</option>
                  <option value="delivered">Đã giao</option>
                  <option value="cancelled">Đã hủy</option>
                </select>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* COUPONS TAB */}
      {tab === 'coupons' && (
        <div className="mt-8 space-y-6">
          <form
            onSubmit={handleCreateCoupon}
            className="flex flex-wrap gap-3 rounded-2xl border border-[#D4AF37]/30 bg-white p-5"
          >
            <input
              type="text"
              required
              value={cCode}
              onChange={(e) => setCCode(e.target.value)}
              placeholder="Mã mới (vd: LOCXUAN)"
              className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm uppercase"
            />
            <input
              type="number"
              value={cPercent}
              onChange={(e) => setCPercent(Number(e.target.value))}
              placeholder="% giảm"
              className="w-28 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
            />
            <input
              type="number"
              value={cMax}
              onChange={(e) => setCMax(Number(e.target.value))}
              placeholder="Giảm tối đa"
              className="w-40 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
            />
            <button
              type="submit"
              className="rounded-full bg-[#A50021] px-6 py-2 text-xs font-bold text-white"
            >
              Tạo mã
            </button>
          </form>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {coupons.map((c) => (
              <div
                key={c.id}
                className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-white p-4"
              >
                <div>
                  <p className="font-mono text-base font-bold text-[#A50021]">{c.code}</p>
                  <p className="text-xs text-[#6B5344]">{c.description}</p>
                </div>
                <button
                  onClick={() => deleteCoupon(c.id)}
                  className="p-2 text-red-600 hover:bg-red-50"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* REVIEWS TAB */}
      {tab === 'reviews' && (
        <div className="mt-8 space-y-3">
          {reviews.map((r) => (
            <div
              key={r.id}
              className="flex items-center justify-between rounded-2xl border border-[#D4AF37]/30 bg-white p-4"
            >
              <div>
                <p className="text-sm font-bold text-[#2A1810]">
                  {r.userName} • <span className="text-[#A50021]">{r.productName}</span>
                </p>
                <p className="mt-1 text-xs text-[#6B5344]">{r.comment}</p>
              </div>
              <button
                onClick={() => toggleReviewApproval(r.id)}
                className={`rounded-full px-3 py-1 text-xs font-bold ${
                  r.approved
                    ? 'bg-emerald-100 text-emerald-700'
                    : 'bg-gray-100 text-gray-600'
                }`}
              >
                {r.approved ? 'Đang hiển thị' : 'Đã ẩn'}
              </button>
            </div>
          ))}
        </div>
      )}
      {/* BANNERS TAB */}
      {tab === 'banners' && heroBanner && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            updateBanner(heroBanner.id, {
              title: bTitle,
              subtitle: bSubtitle,
              image: normalizeImageUrl(bImage),
            });
            if (bImage2.trim()) {
              updateBanner('ban-2', { image: normalizeImageUrl(bImage2) });
            }
            if (bImage3.trim()) {
              updateBanner('ban-3', { image: normalizeImageUrl(bImage3) });
            }
          }}
          className="mt-8 space-y-5 rounded-2xl border border-[#D4AF37]/30 bg-white p-6 shadow-sm"
        >
          <h2 className="font-serif text-xl font-bold text-[#2A1810]">
            Chỉnh Sửa Hero Banner Trang Chủ
          </h2>
          <div>
            <label className="text-xs font-semibold">Tiêu đề lớn (Hero Title)</label>
            <input
              type="text"
              value={bTitle}
              onChange={(e) => setBTitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2.5 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold">Mô tả ngắn (Subtitle)</label>
            <textarea
              rows={2}
              value={bSubtitle}
              onChange={(e) => setBSubtitle(e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
            />
          </div>
          <div>
            <label className="text-xs font-semibold">Hình nền Banner (Tải lên hoặc URL)</label>
            <div className="mt-1 flex flex-wrap items-center gap-3">
              <label className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-[#D4AF37]/60 bg-[#FFF8EE] px-4 py-2 text-xs font-semibold text-[#A50021]">
                <Upload className="h-4 w-4" />
                <span>Tải ảnh Banner mới</span>
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (!file) return;
                    const compressed = await compressImageFile(file, 1400, 0.8);
                    setBImage(compressed);
                  }}
                />
              </label>
              <input
                type="url"
                value={bImage}
                onChange={(e) => setBImage(e.target.value)}
                placeholder="Link ảnh Banner 1 (16:9)"
                className="flex-1 rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
              />
            </div>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              <input
                type="url"
                value={bImage2}
                onChange={(e) => setBImage2(e.target.value)}
                placeholder="Link ảnh Banner 2 (16:9 - tùy chọn)"
                className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
              />
              <input
                type="url"
                value={bImage3}
                onChange={(e) => setBImage3(e.target.value)}
                placeholder="Link ảnh Banner 3 (16:9 - tùy chọn)"
                className="rounded-xl border border-[#D4AF37]/40 px-4 py-2 text-sm"
              />
            </div>
            {bImage && (
              <img
                src={normalizeImageUrl(bImage)}
                alt="Banner preview"
                className="mt-4 aspect-[16/9] max-h-56 w-full rounded-xl object-cover"
              />
            )}
          </div>
          <button
            type="submit"
            className="rounded-full bg-[#A50021] px-7 py-3 text-xs font-bold text-white hover:bg-[#D71920]"
          >
            Lưu thay đổi Banner
          </button>

          {/* Bộ sưu tập Tết 2027 */}
          <div className="border-t border-[#F5EBD9] pt-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#2A1810]">
                Ảnh Bộ Sưu Tập Tết 2027
              </h3>
              <button
                type="button"
                onClick={() => {
                  SEED_CATEGORIES.forEach((c) => updateCategoryImage(c.id, c.image));
                }}
                className="rounded-full bg-[#2A1810] px-4 py-1.5 text-xs font-bold text-[#D4AF37]"
              >
                Đồng bộ Bộ Sưu Tập chuẩn lên Cloud
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {categories.map((cat) => (
                <div
                  key={cat.id}
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#FFF8EE]/50 p-3"
                >
                  <p className="text-xs font-bold text-[#A50021]">{cat.name}</p>
                  <img
                    src={cat.image}
                    alt={cat.name}
                    referrerPolicy="no-referrer"
                    className="mt-2 h-28 w-full rounded-lg object-cover"
                  />
                  <input
                    type="url"
                    defaultValue={cat.image}
                    onBlur={(e) => {
                      const val = normalizeImageUrl(e.target.value);
                      if (val && val !== cat.image) updateCategoryImage(cat.id, val);
                    }}
                    placeholder="Dán URL hoặc link Google Drive..."
                    className="mt-2 w-full rounded-lg border border-[#D4AF37]/40 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Khoảnh khắc xuân 2027 (Lookbook) */}
          <div className="border-t border-[#F5EBD9] pt-6">
            <div className="flex items-center justify-between">
              <h3 className="font-serif text-lg font-bold text-[#2A1810]">
                Ảnh Khoảnh Khắc Xuân 2027 (Lookbook)
              </h3>
              <button
                type="button"
                onClick={() => {
                  lookbookImages.forEach((img, idx) => updateLookbookImage(idx, img));
                }}
                className="rounded-full bg-[#2A1810] px-4 py-1.5 text-xs font-bold text-[#D4AF37]"
              >
                Đồng bộ Lookbook lên Cloud
              </button>
            </div>
            <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {lookbookImages.map((img, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-[#D4AF37]/30 bg-[#FFF8EE]/50 p-3"
                >
                  <p className="text-xs font-bold text-[#A50021]">Lookbook #{idx + 1}</p>
                  <img
                    src={img}
                    alt={`Lookbook ${idx + 1}`}
                    referrerPolicy="no-referrer"
                    className="mt-2 h-28 w-full rounded-lg object-cover"
                  />
                  <input
                    type="url"
                    defaultValue={img}
                    onBlur={(e) => {
                      const val = normalizeImageUrl(e.target.value);
                      if (val && val !== img) updateLookbookImage(idx, val);
                    }}
                    placeholder="Dán URL hoặc link Google Drive..."
                    className="mt-2 w-full rounded-lg border border-[#D4AF37]/40 bg-white px-2.5 py-1.5 text-xs"
                  />
                </div>
              ))}
            </div>
          </div>
        </form>
      )}
    </div>
  );
};
