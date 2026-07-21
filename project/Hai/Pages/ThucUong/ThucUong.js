const categories = [
    {
        id: "bestseller",
        name: "Best seller",
        products: [
            {
                name: "Trà Sữa Phúc Long (L)",
                price: 60000,
                image: "../../../assets/products/tra-sua-phuc-long.jpg"
            },
            {
                name: "Trà Ô Long Sữa (L)",
                price: 60000,
                image: "../../../assets/products/tra-o-long-sua.jpg"
            },
            {
                name: "Hồng Trà Sữa (L)",
                price: 60000,
                image: "../../../assets/products/hong-tra-sua.jpg"
            },
            {
                name: "Trà Sữa Matcha (L)",
                price: 69000,
                image: "../../../assets/products/tra-sua-matcha.jpg"
            }
        ]
    },

    {
        id: "traicay",
        name: "Trà trái cây",
        products: [
            {
                name: "Trà Vải Lài (L)",
                price: 65000,
                image: "../../assets/ThucUong/tra-vai-lai.jpg"
            },
            {
                name: "Trà Lucky Tea (L)",
                price: 70000,
                image: "../../assets/ThucUong/lucky-tea.jpg"
            },
            {
                name: "Hồng Trà Chanh (L)",
                price: 55000,
                image: "../../assets/ThucUong/hong-tra-chanh.jpg"
            },
            {
                name: "Hồng Trà Đào (L)",
                price: 65000,
                image: "../../assets/ThucUong/hong-tra-dao.jpg"
            }
        ]
    },

    {
        id: "trasua",
        name: "Trà sữa",
        products: [
            {
                name: "Trà Sữa Lài (M)",
                price: 55000,
                image: "../../../assets/products/tra-sua-lai.jpg"
            },
            {
                name: "Trà Sữa Socola (M)",
                price: 60000,
                image: "../../../assets/products/tra-sua-socola.jpg"
            },
            {
                name: "Trà Sữa Nhãn Sen (M)",
                price: 60000,
                image: "../../../assets/products/tra-sua-nhan-sen.jpg"
            },
            {
                name: "Hồng Trà Đào Sữa (L)",
                price: 69000,
                image: "../../../assets/products/hong-tra-dao-sua.jpg"
            }
        ]
    },

    {
        id: "caphe",
        name: "Cà phê",
        products: [
            {
                name: "Cà Phê Cappuccino (L)",
                price: 65000,
                image: "../../assets/ThucUong/cappuccino.jpg"
            },
            {
                name: "Cà Phê Sữa Kem Silky (L)",
                price: 65000,
                image: "../../assets/ThucUong/ca-phe-sua-kem-silky.jpg"
            },
            {
                name: "Phin Sữa Đá (M)",
                price: 39000,
                image: "../../assets/ThucUong/phin-sua-da.jpg"
            },
            {
                name: "Cà Phê Latte (M)",
                price: 55000,
                image: "../../assets/ThucUong/latte.jpg"
            }
        ]
    },

    {
        id: "daxay",
        name: "Đá xay",
        products: [
            {
                name: "Oreo Kem Đá Xay",
                price: 69000,
                image: "../../assets/ThucUong/oreo-da-xay.jpg"
            },
            {
                name: "Matcha Đá Xay",
                price: 70000,
                image: "../../assets/ThucUong/matcha-da-xay.jpg"
            },
            {
                name: "Cà Phê Đá Xay",
                price: 70000,
                image: "../../assets/ThucUong/ca-phe-da-xay.jpg"
            },
            {
                name: "Hồng Trà Đác Cam Đá Xay",
                price: 75000,
                image: "../../assets/ThucUong/hong-tra-dac-cam-da-xay.jpg"
            }
        ]
    }
];

function formatPrice(price) {
    return price.toLocaleString("vi-VN");
}

function createCategoryMenu() {
    const categoryMenu = document.getElementById("category-menu");

    categoryMenu.innerHTML = categories
        .map(category => {
            return `
                <li class="submenu">
                    <a href="#${category.id}">
                         ${category.name}
                    </a>
                </li>
            `;
        })
        .join("");
}

function createProductCard(product) {
    return `
        <article class="card">
            <div class="image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >
            </div>

            <div class="info">
                <h3 title="${product.name}">
                    ${product.name}
                </h3>

                <p class="price">
                    ${formatPrice(product.price)}
                    <span>đ</span>
                </p>

                <button
                    type="button"
                    class="buy-button"
                    data-product="${product.name}"
                >
                    <span class="cart-icon"></span>
                    Đặt mua
                </button>
            </div>
        </article>
    `;
}

function displayProducts() {
    const productContainer =
        document.getElementById("product-container");

    productContainer.innerHTML = categories
        .map(category => {
            const productCards = category.products
                .map(product => createProductCard(product))
                .join("");

            return `
                <section
                    id="${category.id}"
                    class="product-section"
                >
                    <h2>${category.name}</h2>

                    <div class="grid">
                        ${productCards}
                    </div>
                </section>
            `;
        })
        .join("");
}

function startApplication() {
    createCategoryMenu();
    displayProducts();
}

startApplication();
