const PRODUCTS = [
  { id: 1, name: "Trà Sữa Phúc Long (L)", price: 60000, badge: "Best Seller", image: "assets/products/tra-sua-phuc-long.jpg", icon: "milk-tea" },
  { id: 2, name: "Trà Ô Long Sữa (L)", price: 60000, badge: "Best Seller", image: "assets/products/tra-o-long-sua.jpg", icon: "milk-tea" },
  { id: 3, name: "Hồng Trà Sữa (L)", price: 60000, badge: null, image: "assets/products/hong-tra-sua.jpg", icon: "milk-tea" },
  { id: 4, name: "Trà Sữa Lài (M)", price: 55000, badge: null, image: "assets/products/tra-sua-lai.jpg", icon: "milk-tea" },
  { id: 5, name: "Trà Sữa Matcha (L)", price: 69000, badge: null, image: "assets/products/tra-sua-matcha.jpg", icon: "matcha" },
  { id: 6, name: "Trà Sữa Socola (M)", price: 60000, badge: null, image: "assets/products/tra-sua-socola.jpg", icon: "milk-tea" },
  { id: 7, name: "Hồng Trà Đào Sữa (L)", price: 69000, badge: null, image: "assets/products/hong-tra-dao-sua.jpg", icon: "fruit-tea" },
  { id: 8, name: "Trà Sữa Nhãn Sen (M)", price: 60000, badge: null, image: "assets/products/tra-sua-nhan-sen.jpg", icon: "milk-tea" },
];

export function getProducts() {
  return Promise.resolve(PRODUCTS);
}
