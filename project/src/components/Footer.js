export function renderFooter() {
  return `
    <footer class="footer">
      <div class="footer__grid">
        <div class="footer__col">
          <h4>ĐỊA CHỈ</h4>
          <p><strong>Trụ sở chính:</strong> Công ty Cổ Phần Phúc Long Heritage - ĐKKD: 0316 871719 do sở KHĐT TPHCM cấp lần đầu ngày 21/05/2021</p>
          <p><strong>Nhà máy:</strong> D_8D_CN Đường XE 1, Khu Công Nghiệp Mỹ Phước III, phường Mỹ Phước, thị xã Bến Cát, tỉnh Bình Dương, Việt Nam.</p>
          <p><strong>Địa chỉ:</strong> Phòng 702, Tầng 7, Tòa nhà Central Plaza, số 17 Lê Duẩn, phường Bến Nghé, quận 1, Hồ Chí Minh.</p>
          <p><strong>Hotline Đặt hàng:</strong> 1800 6779</p>
          <p><strong>Hotline Công ty:</strong> 1900 2345 18 (Bấm phím 0: Lễ Tân | phím 1: CSKH)</p>
          <p><strong>Email:</strong> sales@phuclong.masangroup.com, info2@phuclong.masangroup.com</p>
        </div>

        <div class="footer__col">
          <h4>CÔNG TY</h4>
          <ul>
            <li><a href="Thuan/src/Pages/VeChungToi/VePhucLong/GioiThieuCongTy/GioiThieuCongTy.html">Giới thiệu công ty</a></li>
            <li><a href="#">Thư viện hình ảnh</a></li>
            <li><a href="Thuan/src/Pages/VeChungToi/VePhucLong/LienHe/LienHe.html">Liên hệ</a></li>
            <li><a href="#">Hình ảnh Menu</a></li>
          </ul>
          <h4>KHUYẾN MÃI</h4>
          <ul>
            <li><a href="Hai/Pages/KhuyenMai/KhuyenMai.html">Tin khuyến mãi</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <h4>TUYỂN DỤNG</h4>
          <ul>
            <li><a href="Thuan/src/Pages/VeChungToi/Register/Htch/Htch.html">HTCH</a></li>
            <li><a href="#">Kiosk</a></li>
            <li><a href="#">Văn phòng</a></li>
            <li><a href="#">Nhà máy</a></li>
          </ul>
          <h4>CỬA HÀNG</h4>
          <ul>
            <li><a href="Thuan/src/Pages/VeChungToi/Shop/DSCuaHang/DSCuaHang.html">Danh sách cửa hàng</a></li>
          </ul>
        </div>

        <div class="footer__col">
          <h4>HỘI VIÊN</h4>
          <ul>
            <li><a href="Thuan/src/Pages/HoiVien/faq/faq.html">Câu hỏi thường gặp (FAQ)</a></li>
            <li><a href="Thuan/src/Pages/HoiVien/ChuongTrinhHoiVien/ChuongTrinhHoiVien.html">Điều khoản và điều kiện chương trình hội viên</a></li>
            <li><a href="#">Điều khoản &amp; Điều kiện Thẻ trả trước</a></li>
            <li><a href="#">Điều khoản và Điều kiện sử dụng Thiệp Voucher</a></li>
          </ul>
          <h4>ĐIỀU KHOẢN SỬ DỤNG</h4>
          <ul>
            <li><a href="#">Chính sách bảo mật thông tin</a></li>
            <li><a href="#">Chính sách đặt hàng</a></li>
          </ul>
        </div>

        <div class="footer__col footer__col--contact">
          <h4>LIÊN HỆ</h4>
          <ul>
            <li><a href="Thuan/src/Pages/VeChungToi/VePhucLong/LienHe/LienHe.html">Liên hệ</a></li>
          </ul>
          <div class="footer__badge">
            <svg viewBox="0 0 24 24"><path d="M12 1 3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5zm-1.2 14.5-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4z"/></svg>
            <span>ĐÃ THÔNG BÁO<br/>BỘ CÔNG THƯƠNG</span>
          </div>
        </div>
      </div>

      <div class="footer__bottom">
        <span>© Công ty CP Phúc Long Heritage 2026</span>
        <div class="footer__social">
          <a href="#" aria-label="Instagram"><svg viewBox="0 0 24 24"><path d="M12 2c2.7 0 3 .01 4.1.06 1.1.05 1.85.22 2.5.48.68.26 1.25.62 1.82 1.18.56.56.92 1.14 1.18 1.82.26.65.43 1.4.48 2.5.05 1.1.06 1.4.06 4.1s-.01 3-.06 4.1c-.05 1.1-.22 1.85-.48 2.5a5 5 0 0 1-1.18 1.82 5 5 0 0 1-1.82 1.18c-.65.26-1.4.43-2.5.48-1.1.05-1.4.06-4.1.06s-3-.01-4.1-.06c-1.1-.05-1.85-.22-2.5-.48a5 5 0 0 1-1.82-1.18 5 5 0 0 1-1.18-1.82c-.26-.65-.43-1.4-.48-2.5C2.01 15 2 14.7 2 12s.01-3 .06-4.1c.05-1.1.22-1.85.48-2.5.26-.68.62-1.25 1.18-1.82A5 5 0 0 1 5.54 2.4c.65-.26 1.4-.43 2.5-.48C9.14 2.01 9.44 2 12 2m0 1.8c-2.65 0-2.96.01-4.01.06-.87.04-1.34.18-1.65.3-.42.16-.71.35-1.02.66-.31.31-.5.6-.66 1.02-.12.31-.26.78-.3 1.65C4.31 8.7 4.3 9 4.3 12s.01 3.3.06 4.35c.04.87.18 1.34.3 1.65.16.42.35.71.66 1.02.31.31.6.5 1.02.66.31.12.78.26 1.65.3 1.05.05 1.36.06 4.01.06s2.96-.01 4.01-.06c.87-.04 1.34-.18 1.65-.3.42-.16.71-.35 1.02-.66.31-.31.5-.6.66-1.02.12-.31.26-.78.3-1.65.05-1.05.06-1.36.06-4.35s-.01-3.3-.06-4.35c-.04-.87-.18-1.34-.3-1.65a2.7 2.7 0 0 0-.66-1.02 2.7 2.7 0 0 0-1.02-.66c-.31-.12-.78-.26-1.65-.3-1.05-.05-1.36-.06-4.01-.06M12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10m0 1.8a3.2 3.2 0 1 0 0 6.4 3.2 3.2 0 0 0 0-6.4m5.2-2a1.05 1.05 0 1 1-2.1 0 1.05 1.05 0 0 1 2.1 0"/></svg></a>
          <a href="#" aria-label="Facebook"><svg viewBox="0 0 24 24"><path d="M13.5 21v-7.5H16l.5-3.5h-3V7.7c0-1 .3-1.7 1.7-1.7H16.5V2.8C16.1 2.75 15 2.65 13.7 2.65c-2.6 0-4.2 1.6-4.2 4.4V10H7v3.5h2.5V21z"/></svg></a>
          <a href="#" aria-label="YouTube"><svg viewBox="0 0 24 24"><path d="M21.6 7.2s-.2-1.5-.85-2.15c-.8-.85-1.7-.85-2.1-.9C15.8 4 12 4 12 4s-3.8 0-6.65.15c-.4.05-1.3.05-2.1.9C2.6 5.7 2.4 7.2 2.4 7.2S2.2 9 2.2 10.75v1.5C2.2 14 2.4 15.8 2.4 15.8s.2 1.5.85 2.15c.8.85 1.85.8 2.3.9C7.2 19 12 19 12 19s3.8 0 6.65-.15c.4-.05 1.3-.05 2.1-.9.65-.65.85-2.15.85-2.15s.2-1.8.2-3.55v-1.5c0-1.75-.2-3.55-.2-3.55M9.95 14.5v-6l5.4 3z"/></svg></a>
        </div>
      </div>
    </footer>
  `;
}
