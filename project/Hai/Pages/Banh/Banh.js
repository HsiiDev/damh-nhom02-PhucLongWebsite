const categories = [
    {
        id: "banhlanh",
        name: "Bánh lạnh",
        products: [
            {
                name: "Bánh Flan Phúc Long",
                price: 20000,
                image: "../../assets/Banh/banh-flan.png"
            },
            {
                name: "Bánh Passion Panna Cotta",
                price: 35000,
                image: "../../assets/Banh/passion-panna-cotta.png"
            },
            {
                name: "Bánh Tiramisu",
                price: 38000,
                image: "../../assets/Banh/tiramisu.png"
            }
        ]
    },

    {
        id: "cookiecroissant",
        name: "Bánh cookies - croissant",
        products: [
            {
                name: "Bánh Croissant Choco 45g",
                price: 22000,
                image: "../../assets/Banh/croissant-choco-45g.png"
            },
            {
                name: "Bánh Croissant Bơ 60g",
                price: 35000,
                image: "../../assets/Banh/croissant-60g.png"
            },
            {
                name: "Croissant Bơ Premium",
                price: 39000,
                image: "../../assets/KhuyenMai/Logo/Premium Croissant.png"
            }
        ]
    },

    {
        id: "banhmi",
        name: "Bánh mì",
        products: [
            {
                name: "Bánh Chuối Hạt Dinh Dưỡng",
                price: 39000,
                image: "../../assets/Banh/banh-chuoi-hat-dinh-duong.png"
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
