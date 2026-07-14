const categories = [
    {
        id: "hopgiay",
        name: "Trà hộp giấy",
        products: [
            {
                name: "Trà Lài Hộp Giấy 150g",
                price: 85000,
                image: "../../assets/Tra/tra-lai-hop-giay.png"
            }
        ]
    },

    {
        id: "caocap",
        name: "Trà gói cao cấp",
        products: [
            {
                name: "Trà Ô Long 80 - 150g",
                price: 175000,
                image: "../../assets/Tra/Tra-cao-cap/tra-o-long80-150g.png"
            },
            {
                name: "Trà Ô Long 80 - 100g",
                price: 130000,
                image: "../../assets/Tra/Tra-cao-cap/tra-oolong-80-100g.png"
            }
        ]
    },

    {
        id: "tuiloc",
        name: "Trà túi lọc",
        products: [
            {
                name: "Trà Hồng Trà Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-hong-tra-tui-loc.png"
            },
            {
                name: "Trà Hương Lài Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-huong-lai-tui-loc.png"
            },
            {
                name: "Trà Hương Sen Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-huong-sen-tui-loc.png"
            },
            {
                name: "Trà Hương Vải Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-huong-vai-tui-loc.png"
            },
            {
                name: "Trà Ô Long Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-o-long-tui-loc.png"
            },
            {
                name: "Trà Xanh Túi Lọc",
                price: 70000,
                image: "../../assets/Tra/Tui-Loc/tra-xanh-tui-loc.png"
            }
        ]
    },

    {
        id: "tamgiac",
        name: "Trà túi tam giác",
        products: [
            {
                name: "Trà Lài Túi Tam Giác",
                price: 80000,
                image: "../../assets/Tra/Tui-tam-giac/tra-lai-tui-tam-giac.png"
            },
            {
                name: "Trà Lài Ủ Lạnh Túi Tam Giác",
                price: 114000,
                image: "../../assets/Tra/Tui-tam-giac/tra-u-lanh-tui-tam-giac.png"
            },
            {
                name: "Trà Nõn Tôm Ủ Lạnh",
                price: 135000,
                image: "../../assets/Tra/Tui-tam-giac/tra-non-tom-u-lanh.png"
            },
            {
                name: "Trà Ô Long Túi Tam Giác",
                price: 90000,
                image: "../../assets/Tra/Tui-tam-giac/tra-o-long-tui-tam-giac.png"
            },
            {
                name: "Trà Sen Túi Tam Giác",
                price: 80000,
                image: "../../assets/Tra/Tui-tam-giac/tra-sen-tui-tam-giac.png"
            },
            {
                name: "Trà Xanh Túi Tam Giác",
                price: 80000,
                image: "../../assets/Tra/Tui-tam-giac/tra-xanh-tui-tam-giac.png"
            }
        ]
    },

    {
        id: "tralai",
        name: "Trà lài",
        products: [
            {
                name: "Trà Lài 15 - 500g",
                price: 275000,
                image: "../../assets/Tra/Tra-Lai/tra-lai-15-500g.jpg"
            },
            {
                name: "Trà Lài 15 - 200g",
                price: 105000,
                image: "../../assets/Tra/Tra-Lai/tra-lai-15-200g.jpg"
            },
            {
                name: "Trà Lài Đặc Biệt 100g",
                price: 90000,
                image: "../../assets/Tra/Tra-Lai/tra-lai-dacbiet.jpg"
            }
        ]
    },

    {
        id: "traxanh",
        name: "Trà xanh",
        products: [
            {
                name: "Trà Xanh 15 - 500g",
                price: 185000,
                image: "../../assets/Tra/tra-xanh-15-500g.jpg"
            }
        ]
    },

    {
        id: "trasen",
        name: "Trà sen",
        products: [
            {
                name: "Trà Sen Đặc Biệt 100g",
                price: 90000,
                image: "../../assets/Tra/tra-sen-dac-biet-100g.jpg"
            }
        ]
    },

    {
        id: "traden",
        name: "Trà đen",
        products: [
            {
                name: "Trà Đen 200g",
                price: 120000,
                image: "../../assets/Tra/Tra-den/tra-den-200g.png"
            },
            {
                name: "Trà Đen 500g",
                price: 220000,
                image: "../../assets/Tra/Tra-den/tra-den-500g.png"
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