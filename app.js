const API_URL = "https://dummyjson.com/products?limit=20";

const productList = document.getElementById("productList");
const searchInput = document.getElementById("searchInput");
const message = document.getElementById("message");
const refreshBtn = document.getElementById("refreshBtn");

const detailView = document.getElementById("detailView");
const productDetail = document.getElementById("productDetail");
const backBtn = document.getElementById("backBtn");

let products = [];
async function fetchProducts() {

    message.textContent = "Ürünler yükleniyor...";
    refreshBtn.disabled = true;

    try {

        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("API bağlantı hatası");
        }

        const data = await response.json();

        products = data.products;

        renderProducts(products);

        message.textContent =
            `${products.length} ürün yüklendi.`;

    } catch (error) {

        console.error(error);

        message.textContent =
            "Ürünler yüklenemedi. İnternet bağlantınızı kontrol ediniz.";

    } finally {

        refreshBtn.disabled = false;

    }

}
function renderProducts(productArray) {

    productList.replaceChildren();

    if (productArray.length === 0) {

        message.textContent = "Ürün bulunamadı.";

        return;

    }

    productArray.forEach(function (product) {

        const card = document.createElement("article");

        card.className = "product-card";

        const image = document.createElement("img");

        image.src = product.thumbnail;
        image.alt = product.title;

        const title = document.createElement("h3");

        title.textContent = product.title;

        const category = document.createElement("span");

        category.className = "category";
        category.textContent = product.category;

        const price = document.createElement("p");

        price.className = "price";
        price.textContent = `$${product.price.toFixed(2)}`;

        const button = document.createElement("button");

        button.textContent = "İncele";

        button.addEventListener("click", function () {

            showProductDetail(product.id);

        });

        card.append(image, title, category, price, button);

        productList.appendChild(card);

    });

}
