
// =====================================
// STUDY SPACE - JAVASCRIPT
// =====================================

// Data keranjang
let cart = [];

// Format harga Rupiah
function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}

// =====================================
// TAMBAH PRODUK KE KERANJANG
// =====================================

function addToCart(name, price) {
    const existingProduct = cart.find(item => item.name === name);

    if (existingProduct) {
        existingProduct.quantity++;
    } else {
        cart.push({
            name: name,
            price: price,
            quantity: 1
        });
    }

    updateCartCount();

    alert(name + " berhasil ditambahkan ke keranjang!");
}

// =====================================
// UPDATE JUMLAH KERANJANG
// =====================================

function updateCartCount() {
    const cartCount = document.getElementById("cart-count");

    const totalItems = cart.reduce((total, item) => {
        return total + item.quantity;
    }, 0);

    cartCount.textContent = totalItems;
}

// =====================================
// TAMPILKAN KERANJANG
// =====================================

function showCart() {
    if (cart.length === 0) {
        alert("Keranjang kamu masih kosong. Yuk, pilih produk dulu!");
        return;
    }

    let cartMessage = "ISI KERANJANG STUDY SPACE\n\n";
    let total = 0;

    cart.forEach((item, index) => {
        const subtotal = item.price * item.quantity;
        total += subtotal;

        cartMessage +=
            (index + 1) + ". " + item.name +
            "\n   " + item.quantity + " x " +
            formatRupiah(item.price) +
            "\n   Subtotal: " + formatRupiah(subtotal) +
            "\n\n";
    });

    cartMessage += "--------------------------\n";
    cartMessage += "TOTAL: " + formatRupiah(total);

    const checkout = confirm(
        cartMessage + "\n\nApakah kamu ingin mengosongkan keranjang?"
    );

    if (checkout) {
        cart = [];
        updateCartCount();
        alert("Keranjang berhasil dikosongkan.");
    }
}

// =====================================
// PENCARIAN PRODUK
// =====================================

const searchInput = document.getElementById("searchInput");
const productCards = document.querySelectorAll(".product-card");

if (searchInput) {
    searchInput.addEventListener("input", function () {
        const keyword = this.value.toLowerCase().trim();

        productCards.forEach(card => {
            const productName = card.querySelector("h3")
                .textContent.toLowerCase();

            const productDescription = card.querySelector(".product-info p")
                .textContent.toLowerCase();

            const matchesSearch =
                productName.includes(keyword) ||
                productDescription.includes(keyword);

            const activeCategory = document.querySelector(".category.active");
            const selectedCategory = activeCategory
                ? activeCategory.dataset.filter
                : "all";

            const matchesCategory =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            card.style.display =
                matchesSearch && matchesCategory ? "" : "none";
        });
    });
}

// =====================================
// FILTER KATEGORI
// =====================================

const categoryButtons = document.querySelectorAll(".category");

categoryButtons.forEach(button => {
    button.addEventListener("click", function () {

        // Menghapus status aktif dari semua tombol
        categoryButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Mengaktifkan tombol yang dipilih
        this.classList.add("active");

        const selectedCategory = this.dataset.filter;
        const keyword = searchInput
            ? searchInput.value.toLowerCase().trim()
            : "";

        productCards.forEach(card => {
            const productName = card.querySelector("h3")
                .textContent.toLowerCase();

            const productDescription = card.querySelector(".product-info p")
                .textContent.toLowerCase();

            const matchesCategory =
                selectedCategory === "all" ||
                card.dataset.category === selectedCategory;

            const matchesSearch =
                productName.includes(keyword) ||
                productDescription.includes(keyword);

            card.style.display =
                matchesCategory && matchesSearch ? "" : "none";
        });
    });
});

// =====================================
// SELESAI
// =====================================

updateCartCount();
