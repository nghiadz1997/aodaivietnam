# NOVA ÁO DÀI – TẾT SUM VẦY 2027

Website thương mại điện tử thời trang Áo Dài Tết cao cấp, xây dựng bằng **React + TypeScript + Vite + Tailwind CSS + Framer Motion + Recharts + Firebase**.

## Tính năng nổi bật

- **Trang chủ Tết 2027**: Hero Banner editorial với lồng đèn đung đưa, hiệu ứng hoa đào/hoa mai rơi, tuyết nhẹ, pháo hoa tương tác (có nút bật/tắt hiệu ứng), Popup Chúc Mừng Năm Mới 2027.
- **24 Sản phẩm Áo Dài**: Đầy đủ danh mục (Áo dài nữ, nam, gia đình, cách tân, trẻ em) với giá gốc, giá khuyến mãi, chất liệu, màu sắc, kích thước S–XXL, tồn kho.
- **Mua hàng hoàn chỉnh**: Bộ lọc nâng cao, Quick View, Chi tiết sản phẩm, Giỏ hàng lưu `localStorage` (không mất khi F5), Mã giảm giá (`TET2027`, `NOVA30`, `XUANNHUY`), Thanh toán COD / Chuyển khoản, Theo dõi đơn hàng.
- **Tài khoản khách hàng**: Đăng ký, đăng nhập, đăng nhập nhanh Demo, lịch sử đơn hàng, hủy đơn, danh sách yêu thích.
- **Trang quản trị `/admin`**: Dashboard doanh thu (Recharts), quản lý sản phẩm, đơn hàng, mã giảm giá, đánh giá, chuyển đổi chế độ **Demo Local / Firebase Cloud**.

## Cài đặt & Chạy ứng dụng

```bash
npm install
npm run dev
```

## Cấu hình Firebase

Sao chép `.env.example` thành `.env` và điền thông tin dự án Firebase của bạn (hoặc sử dụng trực tiếp cấu hình mặc định đã tích hợp sẵn). Deploy `firestore.rules` và `storage.rules` lên Firebase Console khi sử dụng môi trường Production.
