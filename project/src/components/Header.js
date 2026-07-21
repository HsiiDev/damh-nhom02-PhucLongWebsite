/**
 * Bat dropdown bang su kien mouseenter/mouseleave thuc su, thay vi CSS :hover
 * thuan tuy. Ly do: neu chi dung :hover, sau khi bam 1 link ben trong dropdown
 * (vi du "Bánh cookies - croissant"), chuot khong di chuyen nen van dang "hover"
 * dung vi tri do tren trang moi vua dieu huong toi - dropdown se tu mo lai va
 * che mat noi dung, phai re chuot ra ngoai moi dong duoc.
 *
 * Ngay sau khi trang moi load xong, trinh duyet co the tu ban mouseenter/mouseover
 * dua theo vi tri chuot hien tai de dong bo trang thai hover, du nguoi dung khong
 * he nhuc nhich chuot. Dung 2 lop chan de loai bo truong hop nay:
 *   1) Khoa 500ms ngay sau khi trang load - bat ky mouseenter nao trong khoang
 *      do deu bi bo qua, bat ke that hay "gia".
 *   2) Kiem tra event.movementX/Y: mouseenter "gia" do trinh duyet tu tinh
 *      thuong co movementX/Y = 0 (khong co dich chuyen chuot that su), trong khi
 *      chuot nguoi dung di chuyen that thi luon khac 0.
 */
export function initHeaderDropdowns(scopeEl) {
  const readyAt = Date.now() + 500;

  scopeEl.querySelectorAll(".has-dropdown").forEach((li) => {
    li.addEventListener("mouseenter", (event) => {
      const isPastGracePeriod = Date.now() >= readyAt;
      const hasRealMovement = event.movementX !== 0 || event.movementY !== 0;
      if (isPastGracePeriod || hasRealMovement) li.classList.add("is-open");
    });
    li.addEventListener("mouseleave", () => li.classList.remove("is-open"));
  });
}

export function renderHeader() {
  return `
    <header class="header">
      <div class="header__inner">
        <a href="#/" class="logo">
          <img src="Thuan/src/Asset/logo-ba196fcddcd6f23a70406fd4cf71d422.png" alt="Phúc Long Logo" />
        </a>

        <div class="search">
          <i class="fa-solid fa-magnifying-glass search__icon" aria-hidden="true"></i>
          <input type="text" placeholder="Bạn muốn mua gì..." />
        </div>

        <div class="header__actions">
          <button class="delivery-btn">
            <i class="fa-solid fa-truck-fast" aria-hidden="true"></i>
            <span>Chọn Phương Thức Nhận Hàng</span>
          </button>
          <button class="icon-btn" aria-label="Thư">
            <i class="fa-regular fa-envelope" aria-hidden="true"></i>
          </button>
          <button class="icon-btn" aria-label="Tài khoản">
            <i class="fa-regular fa-user" aria-hidden="true"></i>
          </button>
        </div>
      </div>

      <nav class="nav">
        <ul class="nav__list">
          <li><a href="#/" class="active">TRANG CHỦ</a></li>

          <li class="has-dropdown">
            <a href="Hai/Pages/MenuTra/MenuTra.html">MENU</a>
            <div class="dropdown-menu dropdown-menu--wide">
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">THỨC UỐNG</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/Bst_moi/BstMoi.html">Bst đông phương mỹ nhân</a></li>
                  <li><a href="#/#menu">Best seller</a></li>
                  <li><a href="Hai/Pages/ThucUong/ThucUong.html#traicay">Trà trái cây</a></li>
                  <li><a href="Hai/Pages/ThucUong/ThucUong.html#trasua">Trà sữa</a></li>
                  <li><a href="Hai/Pages/ThucUong/ThucUong.html#caphe">Cà phê</a></li>
                  <li><a href="Hai/Pages/ThucUong/ThucUong.html#daxay">Đá xay</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">BÁNH</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/Banh/Banh.html#banhlanh">Bánh lạnh</a></li>
                  <li><a href="Hai/Pages/Banh/Banh.html#cookiecroissant">Bánh cookies - croissant</a></li>
                  <li><a href="Hai/Pages/Banh/Banh.html#banhmi">Bánh mì</a></li>
                </ul>
                <h4 class="dropdown-column__title" style="margin-top: 22px;">TRÀ</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#hopgiay">Trà hộp giấy</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#caocap">Trà gói cao cấp</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#tuiloc">Trà túi lọc</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#tamgiac">Trà túi tam giác</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#tralai">Trà lài</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#traxanh">Trà xanh</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#trasen">Trà sen</a></li>
                  <li><a href="Hai/Pages/MenuTra/MenuTra.html#traden">Trà đen</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">BST MỚI</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/Bst_moi/BstMoi.html">Bst mới</a></li>
                </ul>
              </div>
            </div>
          </li>

          <li class="has-dropdown">
            <a href="Hai/Pages/SanPhamDongGoi/SanPhamDongGoi.html">SẢN PHẨM ĐÓNG GÓI</a>
            <div class="dropdown-menu dropdown-menu--medium">
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">CÀ PHÊ</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/SanPhamDongGoi/SanPhamDongGoi.html#caphe">Cà phê hạt không bơ</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">MERCHANDISE</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Hai/Pages/SanPhamDongGoi/SanPhamDongGoi.html#merchandise">Phúc long weaving</a></li>
                </ul>
              </div>
            </div>
          </li>

          <li class="has-dropdown">
            <a href="Thuan/src/Pages/VeChungToi/VePhucLong/GioiThieuCongTy/GioiThieuCongTy.html">VỀ CHÚNG TÔI</a>
            <div class="dropdown-menu dropdown-menu--large">
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">CÀ PHÊ</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Thuan/src/Pages/VeChungToi/Cafe/HanhTrinhTachCafe/HanhTrinhTachCafe.html">Hành trình tách cà phê</a></li>
                  <li><a href="Thuan/src/Pages/VeChungToi/Cafe/HatCafePL/HatCafePL.html">Hạt cà phê phúc long</a></li>
                  <li><a href="Thuan/src/Pages/VeChungToi/Cafe/NgheThuatPhaChe/NgheThuatPhaChe.html">Nghệ thuật pha chế</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">TRÀ</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Thuan/src/Pages/VeChungToi/Tea/HanhTrinhTachTra/HanhTrinhTachTra.html">Hành trình tách trà</a></li>
                  <li><a href="Thuan/src/Pages/VeChungToi/Tea/NgheThuatPhaCheTra/NgheThuatPhaCheTra.html">Nghệ thuật pha chế</a></li>
                  <li><a href="Thuan/src/Pages/VeChungToi/Tea/ThietKeTuiLoc/ThietKeTuiLoc.html">Thiết kế mới trà túi lọc</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">VỀ PHÚC LONG</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Thuan/src/Pages/VeChungToi/VePhucLong/GioiThieuCongTy/GioiThieuCongTy.html">Giới thiệu công ty</a></li>
                  <li><a href="#">Thư viện hình ảnh</a></li>
                  <li><a href="Thuan/src/Pages/VeChungToi/VePhucLong/LienHe/LienHe.html">Liên hệ</a></li>
                  <li><a href="#">Hình ảnh menu</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">TUYỂN DỤNG</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Thuan/src/Pages/VeChungToi/Register/Htch/Htch.html">Htch</a></li>
                </ul>
              </div>
              <div class="dropdown-column">
                <h4 class="dropdown-column__title">CỬA HÀNG</h4>
                <ul class="dropdown-column__links">
                  <li><a href="Thuan/src/Pages/VeChungToi/Shop/DSCuaHang/DSCuaHang.html">Danh sách cửa hàng</a></li>
                </ul>
              </div>
            </div>
          </li>

          <li><a href="Hai/Pages/KhuyenMai/KhuyenMai.html">KHUYẾN MÃI</a></li>

          <li class="has-dropdown">
            <a href="Thuan/src/Pages/HoiVien/ChuongTrinhHoiVien/ChuongTrinhHoiVien.html">HỘI VIÊN</a>
            <div class="dropdown-list">
              <ul class="dropdown-list__links">
                <li><a href="Thuan/src/Pages/HoiVien/faq/faq.html">Câu hỏi thường gặp (FAQ)</a></li>
                <li><a href="Thuan/src/Pages/HoiVien/ChuongTrinhHoiVien/ChuongTrinhHoiVien.html">Điều khoản và điều kiện chương trình hội viên</a></li>
              </ul>
            </div>
          </li>
        </ul>
      </nav>
    </header>
  `;
}
