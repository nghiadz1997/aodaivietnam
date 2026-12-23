import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { ProductCard } from '../components/ProductCard';
import { QuickViewModal } from '../components/QuickViewModal';
import type { Product } from '../types';

export const ShopPage: React.FC = () => {
  const { products, categories } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCat = searchParams.get('cat') || 'all';
  const initialQ = searchParams.get('q') || '';

  const [selectedCat, setSelectedCat] = useState(initialCat);
  const [searchText, setSearchText] = useState(initialQ);

  useEffect(() => {
    setSelectedCat(searchParams.get('cat') || 'all');
    setSearchText(searchParams.get('q') || '');
    setPage(1);
  }, [searchParams]);
  const [maxPrice, setMaxPrice] = useState<number>(8000000);
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('featured');
  const [page, setPage] = useState(1);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  const pageSize = 12;

  const allColors = useMemo(() => {
    const set = new Set<string>();
    products.forEach((p) => p.colors.forEach((c) => set.add(c)));
    return Array.from(set);
  }, [products]);

  const filtered = useMemo(() => {
    return products
      .filter((p) => {
        if (selectedCat !== 'all' && p.category !== selectedCat) return false;
        if (p.salePrice > maxPrice) return false;
        if (selectedColor !== 'all' && !p.colors.includes(selectedColor)) return false;
        if (selectedSize !== 'all' && !p.sizes.includes(selectedSize)) return false;
        if (
          searchText.trim() &&
          !p.name.toLowerCase().includes(searchText.toLowerCase()) &&
          !p.material.toLowerCase().includes(searchText.toLowerCase())
        ) {
          return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'price-asc') return a.salePrice - b.salePrice;
        if (sortBy === 'price-desc') return b.salePrice - a.salePrice;
        if (sortBy === 'newest') return b.createdAt.localeCompare(a.createdAt);
        return (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      });
  }, [products, selectedCat, maxPrice, selectedColor, selectedSize, searchText, sortBy]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const resetFilters = () => {
    setSelectedCat('all');
    setSearchText('');
    setMaxPrice(8000000);
    setSelectedColor('all');
    setSelectedSize('all');
    setSortBy('featured');
    setPage(1);
    setSearchParams({});
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="border-b border-[#D4AF37]/30 pb-6">
        <p className="text-xs font-semibold tracking-[0.25em] text-[#A50021] uppercase">
          NOVA ÁO DÀI • TẾT 2027
        </p>
        <h1 className="mt-1 font-serif text-3xl font-bold text-[#2A1810] sm:text-4xl">
          Bộ Sưu Tập Áo Dài
        </h1>
        <p className="mt-2 text-sm text-[#6B5344]">
          Hiển thị {filtered.length} thiết kế tinh tuyển cho mùa xuân mới.
        </p>
      </div>

      {/* Filters & Controls */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-4">
        <aside className="space-y-6 rounded-2xl border border-[#D4AF37]/25 bg-white p-5 shadow-sm lg:h-fit">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 font-serif text-lg font-bold text-[#2A1810]">
              <SlidersHorizontal className="h-4 w-4 text-[#A50021]" /> Bộ lọc
            </span>
            <button
              onClick={resetFilters}
              className="flex items-center gap-1 text-xs font-medium text-[#A50021] hover:underline"
            >
              <X className="h-3.5 w-3.5" /> Xóa lọc
            </button>
          </div>

          {/* Search */}
          <div>
            <label className="text-xs font-semibold text-[#2A1810]">Tìm kiếm</label>
            <div className="relative mt-1.5">
              <Search className="absolute left-3 top-2.5 h-4 w-4 text-[#6B5344]" />
              <input
                type="text"
                value={searchText}
                onChange={(e) => {
                  setSearchText(e.target.value);
                  setPage(1);
                }}
                placeholder="Tên áo dài, chất liệu..."
                className="w-full rounded-xl border border-[#D4AF37]/40 bg-[#FFF8EE]/50 py-2 pl-9 pr-3 text-sm outline-none focus:border-[#A50021]"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="text-xs font-semibold text-[#2A1810]">Danh mục</label>
            <div className="mt-2 flex flex-col gap-1.5">
              <button
                onClick={() => {
                  setSelectedCat('all');
                  setPage(1);
                }}
                className={`rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                  selectedCat === 'all'
                    ? 'bg-[#A50021] text-white'
                    : 'text-[#2A1810] hover:bg-[#F5EBD9]'
                }`}
              >
                Tất cả danh mục
              </button>
              {categories.map((c) => (
                <button
                  key={c.id}
                  onClick={() => {
                    setSelectedCat(c.slug);
                    setPage(1);
                  }}
                  className={`rounded-lg px-3 py-1.5 text-left text-xs font-medium transition ${
                    selectedCat === c.slug
                      ? 'bg-[#A50021] text-white'
                      : 'text-[#2A1810] hover:bg-[#F5EBD9]'
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          </div>

          {/* Max Price */}
          <div>
            <div className="flex justify-between text-xs font-semibold text-[#2A1810]">
              <span>Giá tối đa</span>
              <span className="text-[#A50021]">
                {(maxPrice / 1000000).toFixed(1)} triệu đ
              </span>
            </div>
            <input
              type="range"
              min={1000000}
              max={8000000}
              step={500000}
              value={maxPrice}
              onChange={(e) => {
                setMaxPrice(Number(e.target.value));
                setPage(1);
              }}
              className="mt-2 w-full accent-[#A50021]"
            />
          </div>

          {/* Color */}
          <div>
            <label className="text-xs font-semibold text-[#2A1810]">Màu sắc</label>
            <select
              value={selectedColor}
              onChange={(e) => {
                setSelectedColor(e.target.value);
                setPage(1);
              }}
              className="mt-1.5 w-full rounded-xl border border-[#D4AF37]/40 bg-white px-3 py-2 text-xs outline-none"
            >
              <option value="all">Tất cả màu sắc</option>
              {allColors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          {/* Size */}
          <div>
            <label className="text-xs font-semibold text-[#2A1810]">Kích thước</label>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {['all', 'S', 'M', 'L', 'XL', 'XXL'].map((s) => (
                <button
                  key={s}
                  onClick={() => {
                    setSelectedSize(s);
                    setPage(1);
                  }}
                  className={`rounded-lg border px-2.5 py-1 text-xs font-semibold transition ${
                    selectedSize === s
                      ? 'border-[#A50021] bg-[#A50021] text-white'
                      : 'border-[#D4AF37]/40 bg-white text-[#2A1810]'
                  }`}
                >
                  {s === 'all' ? 'Tất cả' : s}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-3">
          <div className="mb-6 flex items-center justify-between">
            <span className="text-xs text-[#6B5344]">
              Trang {page} / {totalPages}
            </span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="rounded-full border border-[#D4AF37]/40 bg-white px-4 py-2 text-xs font-medium text-[#2A1810] outline-none"
            >
              <option value="featured">Nổi bật nhất</option>
              <option value="price-asc">Giá: Thấp đến Cao</option>
              <option value="price-desc">Giá: Cao đến Thấp</option>
              <option value="newest">Mới nhất</option>
            </select>
          </div>

          {paginated.length === 0 ? (
            <div className="rounded-2xl border border-[#D4AF37]/30 bg-white p-12 text-center">
              <p className="font-serif text-xl font-semibold text-[#2A1810]">
                Không tìm thấy sản phẩm phù hợp
              </p>
              <button
                onClick={resetFilters}
                className="mt-4 rounded-full bg-[#A50021] px-6 py-2.5 text-xs font-semibold text-white"
              >
                Xem tất cả sản phẩm
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
              {paginated.map((p) => (
                <ProductCard
                  key={p.id}
                  product={p}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="mt-10 flex justify-center gap-2">
              {Array.from({ length: totalPages }).map((_, i) => (
                <button
                  key={i}
                  onClick={() => {
                    setPage(i + 1);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`h-9 w-9 rounded-full text-xs font-bold transition ${
                    page === i + 1
                      ? 'bg-[#A50021] text-white'
                      : 'border border-[#D4AF37]/40 bg-white text-[#2A1810] hover:bg-[#F5EBD9]'
                  }`}
                >
                  {i + 1}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
      />
    </div>
  );
};
