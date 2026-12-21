import { useEffect } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { StoreProvider } from './context/StoreContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { TetEffects } from './components/TetEffects';
import { TetPopup } from './components/TetPopup';
import { ToastContainer } from './components/ToastContainer';
import { ChristmasGreeting } from './components/ChristmasGreeting';
import { AnonyVietSnow } from './components/AnonyVietSnow';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AccountPage } from './pages/AccountPage';
import { AdminPage } from './pages/AdminPage';
import { RentalPage } from './pages/RentalPage';
import {
  AboutPage,
  ContactPage,
  NotFoundPage,
  PolicyPage,
  SizeGuidePage,
  TrackOrderPage,
} from './pages/SecondaryPages';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export function App() {
  return (
    <StoreProvider>
      <BrowserRouter>
        <ScrollToTop />
        <div className="flex min-h-screen flex-col bg-[#FFF8EE] text-[#2A1810]">
          <TetEffects />
          <AnonyVietSnow />
          <TetPopup />
          <ChristmasGreeting />
          <ToastContainer />
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/shop" element={<ShopPage />} />
              <Route path="/product/:id" element={<ProductDetailPage />} />
              <Route path="/cart" element={<CartPage />} />
              <Route path="/checkout" element={<CheckoutPage />} />
              <Route path="/account" element={<AccountPage />} />
              <Route path="/admin" element={<AdminPage />} />
              <Route path="/rental" element={<RentalPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/size-guide" element={<SizeGuidePage />} />
              <Route path="/track-order" element={<TrackOrderPage />} />
              <Route
                path="/shipping-policy"
                element={
                  <PolicyPage
                    title="Chính Sách Giao Hàng"
                    content={[
                      'Miễn phí giao hàng toàn quốc cho đơn hàng từ 2.000.000đ trở lên.',
                      'Giao hàng hỏa tốc trong 24h tại khu vực nội thành TP. Hồ Chí Minh và Hà Nội.',
                      'Đơn hàng tỉnh được giao trong 2 – 4 ngày làm việc qua đối tác vận chuyển cao cấp, đóng gói hộp quà Tết sang trọng.',
                    ]}
                  />
                }
              />
              <Route
                path="/return-policy"
                element={
                  <PolicyPage
                    title="Chính Sách Đổi Trả"
                    content={[
                      'Hỗ trợ đổi size miễn phí trong vòng 7 ngày kể từ ngày nhận hàng.',
                      'Sản phẩm đổi trả cần còn nguyên tem mác, chưa qua sử dụng hoặc giặt ủi.',
                      'Hoàn tiền 100% nếu sản phẩm có lỗi từ nhà sản xuất.',
                    ]}
                  />
                }
              />
              <Route
                path="/privacy-policy"
                element={
                  <PolicyPage
                    title="Chính Sách Bảo Mật"
                    content={[
                      'NOVA ÁO DÀI cam kết bảo mật tuyệt đối thông tin cá nhân và lịch sử mua hàng của quý khách.',
                      'Thông tin chỉ được sử dụng cho mục đích xử lý đơn hàng, giao nhận và chăm sóc khách hàng.',
                    ]}
                  />
                }
              />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </StoreProvider>
  );
}

export default App;
