const categories = [
    {
        id: "caphe",
        name: "Cà phê hạt không bơ",
        products: [
            {
                name: "Cà Phê Arabica - Culi",
                price: 275000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-arabica-culi.png"
            },
            {
                name: "Cà Phê King Không Bơ",
                price: 275000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-king-khong-bo.png"
            },
            {
                name: "Cà Phê Culi 500g",
                price: 260000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-culi 500g.png"
            },
            {
                name: "Cà Phê Moka Không Bơ",
                price: 285000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-moka-khong-bo.png"
            },
            {
                name: "Cà Phê Culi 200g",
                price: 115000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-culi 200g.png"
            },
            {
                name: "Cà Phê Robusta Không Bơ",
                price: 90000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-robusta-khong.png"
            },
            {
                name: "Cà Phê Arabica - Culi",
                price: 120000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-arabica-culi.png"
            },
            {
                name: "Cà Phê Robusta Không Bơ",
                price: 205000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-robusta-khong 2.png"
            },
            {
                name: "Cà Phê Robusta - Culi",
                price: 105000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-robusta-culi.png"
            },
            {
                name: "Cà Phê Robusta - Culi",
                price: 235000,
                image: "../../assets/SanPhamDongGoi/Ca-phe/ca-phe-robusta-culi 2.png"
            }
        ]
    },

    {
        id: "merchandise",
        name: "Phúc Long weaving",
        products: [
            {
                name: "Bình giữ nhiệt 20oz",
                price: 490000,
                label: "BST Phúc Long Weaving",
                image: "../../assets/SanPhamDongGoi/Merchandise/binh-giu-nhiet 20oz.png"
            },
            {
                name: "Bình giữ nhiệt 20oz",
                price: 490000,
                label: "BST Phúc Long Weaving",
                image: "../../assets/SanPhamDongGoi/Merchandise/binh-giu-nhiet 20oz trang.png"
            },
            {
                name: "Túi Phúc Long nhựa PP",
                price: 290000,
                label: "BST Phúc Long Weaving",
                image: "../../assets/SanPhamDongGoi/Merchandise/tui-phuc-long-nhua PP.png"
            },
            {
                name: "Bộ ấm trà sứ Phúc Long",
                price: 790000,
                label: "BST Phúc Long Weaving",
                image: "../../assets/SanPhamDongGoi/Merchandise/bo-am-tra-su-phuc-long.png"
            }
        ]
    }
];

function formatPrice(price) {
    return price.toLocaleString("vi-VN");
}

function createProductCard(product) {
    const label = product.label
        ? `<div class="product-label">${product.label}</div>`
        : "";

    return `
        <article class="card">
            <div class="image">
                <img
                    src="${product.image}"
                    alt="${product.name}"
                >
            </div>

            ${label}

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
                    data-name="${product.name}"
                >
                     Đặt mua
                </button>
            </div>
        </article>
    `;
}

function renderProducts() {
    const container =
        document.getElementById("product-container");

    container.innerHTML = categories
        .map(category => {
            const cards = category.products
                .map(createProductCard)
                .join("");

            return `
                <section
                    id="${category.id}"
                    class="product-section"
                >
                    <h2>${category.name}</h2>

                    <div class="grid">
                        ${cards}
                    </div>
                </section>
            `;
        })
        .join("");
}



renderProducts();
