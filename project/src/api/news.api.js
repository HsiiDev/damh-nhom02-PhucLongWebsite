const NEWS = [
  { id: 1, title: 'BẬT CHẤT HÈ, LÊN ĐỒ ĐÚNG ĐIỆU "LÔ CỒ" VIBE CÙNG PHÚC LONG!', views: 582, image: "assets/news/bat-chat-he.png" },
  { id: 2, title: "Vọng Nguyệt Thưởng Danh Trà - Đan Tinh Hoa Gắn Kết", views: 213, image: "assets/news/vong-nguyet-danh-tra.jpg" },
  { id: 3, title: "CROISSANT BƠ PREMIUM MỚI CHÍNH THỨC GIA NHẬP BỘ ĐÔI COMBO HÈ!", views: 312, image: "assets/news/croissant-bo-premium.png" },
  { id: 4, title: "SÁNG TẠO VỊ HÈ – RINH DEAL ĐẬM VỊ CÙNG PHÚC LONG", views: 1152, image: "assets/news/sang-tao-vi-he.png" },
  { id: 5, title: "COMBO HÈ ĐẬM VỊ - TIẾP SỨC VI VU", views: 2693, image: "assets/news/combo-he-dam-vi.png" },
  { id: 6, title: "Thể Lệ Chương Trình Xé Ly Rinh Quà - Phúc Long 58 năm", views: 137855, image: "assets/news/xe-ly-rinh-qua.jpg" },
  { id: 7, title: 'BỘ BA "MỸ NHÂN" ĐÃ SẴN SÀNG – HỘI MƠ ĐÀO RỘN RÀNG ĐÓN TÂM GIAO', views: 3262, image: "assets/news/bo-ba-my-nhan.png" },
  { id: 8, title: 'PHÚC LONG TỰ HÀO RA MẮT BST QUAI XÁCH LY "TRỌN MỘT VIỆT NAM"', views: 3120, image: "assets/news/quai-xach-ly-vietnam.png" },
];

export function getNews() {
  return Promise.resolve(NEWS);
}
