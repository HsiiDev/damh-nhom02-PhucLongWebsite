const products = [

    {
        name: "Trà Đông Phương Mơ",
        price: 75000,
        image: "../../assets/Bst_moi/tra-dong-phuong-mo.png"
    },

    {
        name: "Trà Sữa Đông Phương",
        price: 75000,
        image: "../../assets/Bst_moi/tra-sua-dong-phuong.png"
    },

    {
        name: "Cà Phê Mơ Đào (M)",
        price: 75000,
        image: "../../assets/Bst_moi/ca-phe-mo-dao.png"
    },

    {
        name: "Trà Đông Phương Mơ",
        price: 75000,
        image: "../../assets/Bst_moi/tra-dong-phuong-mo.png"
    },

    {
        name: "Cà Phê Mơ (H)",
        price: 75000,
        image: "../../assets/Bst_moi/ca-phe-mo H.png"
    }

];

const productContainer = document.getElementById("products");

function formatPrice(price) {
    return price.toLocaleString("vi-VN");
}

function createCard(product) {

    return `

    <div class="card">

        <div class="image">

            <img
                src="${product.image}"
                alt="${product.name}"
            >

        </div>

        <div class="new-tag">

            MỚI - ĐÔNG PHƯƠNG MỸ NHÂN

        </div>

        <div class="info">

            <h3>

                ${product.name}

            </h3>

            <p class="price">

                ${formatPrice(product.price)} đ

            </p>

            <button
                class="buy-btn"
                data-name="${product.name}"
            >

                Đặt mua

            </button>

        </div>

    </div>

    `;
}

function renderProducts() {

    productContainer.innerHTML = products
        .map(createCard)
        .join("");

}

renderProducts();