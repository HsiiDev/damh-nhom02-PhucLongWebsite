const HERO_SLIDES = [
  { id: 1, image: "assets/hero/banner-croissant.png", alt: "Banner Croissant Phúc Long", link: "Hai/Pages/KhuyenMai/Content/Premium_croissant.html" },
  { id: 2, image: "assets/hero/banner-caphe.jpg", alt: "Banner Cà Phê", link: null },
  { id: 3, image: "assets/hero/banner-mooncake.png", alt: "Banner Mooncake", link: null },
  { id: 4, image: "assets/hero/banner-summer-tuiluoi.jpg", alt: "Banner summer merchandise túi lưới", link: null },
  { id: 5, image: "assets/hero/banner-summer-binh.jpg", alt: "Banner summer merchandise bình", link: null },
  { id: 6, image: "assets/hero/banner-summer-mockhoa.png", alt: "Banner summer merchandise móc khóa", link: null },
];

export function getHeroSlides() {
  return Promise.resolve(HERO_SLIDES);
}
