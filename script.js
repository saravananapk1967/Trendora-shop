// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const closeBtn = document.getElementById("closeBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", function () {
    mobileNav.classList.add("open");
});

closeBtn.addEventListener("click", function () {
    mobileNav.classList.remove("open");
});

document.querySelectorAll(".mobile-nav a").forEach(function (link) {
    link.addEventListener("click", function () {
        mobileNav.classList.remove("open");
    });
});

// Product filtering and searching
const filterBtns = document.querySelectorAll(".filter-btn");
const collectionBtns = document.querySelectorAll(".collection-card");
const products = document.querySelectorAll(".product-card");
const searchInput = document.getElementById("searchInput");
const noResult = document.getElementById("noResult");

let currentFilter = "all";

function showProducts() {
    const searchText = searchInput.value.toLowerCase().trim();
    let visibleCount = 0;

    products.forEach(function (product) {
        const category = product.dataset.category;
        const name = product.dataset.name.toLowerCase();

        const categoryMatch = currentFilter === "all" || category === currentFilter;
        const searchMatch = name.includes(searchText);

        if (categoryMatch && searchMatch) {
            product.classList.remove("hide");
            visibleCount++;
        } else {
            product.classList.add("hide");
        }
    });

    noResult.style.display = visibleCount === 0 ? "block" : "none";
}

filterBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        currentFilter = btn.dataset.filter;

        filterBtns.forEach(function (item) {
            item.classList.remove("active");
        });

        btn.classList.add("active");
        showProducts();
    });
});

collectionBtns.forEach(function (card) {
    card.addEventListener("click", function () {
        currentFilter = card.dataset.filter;

        filterBtns.forEach(function (btn) {
            btn.classList.toggle("active", btn.dataset.filter === currentFilter);
        });

        showProducts();
        document.getElementById("products").scrollIntoView({ behavior: "smooth" });
    });
});

searchInput.addEventListener("keyup", showProducts);

// Simple cart counter
const addBtns = document.querySelectorAll(".add-btn");
const cartCount = document.getElementById("cartCount");
let count = 0;

addBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
        count++;
        cartCount.textContent = count;
        btn.innerHTML = 'Added <i class="fa-solid fa-check"></i>';

        setTimeout(function () {
            btn.innerHTML = 'Add <i class="fa-solid fa-plus"></i>';
        }, 900);
    });
});

// Newsletter validation
const subscribeBtn = document.getElementById("subscribeBtn");
const emailInput = document.getElementById("emailInput");

subscribeBtn.addEventListener("click", function () {
    const email = emailInput.value.trim();
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (email === "") {
        alert("Please enter your email address.");
    } else if (!emailPattern.test(email)) {
        alert("Please enter a valid email address.");
    } else {
        alert("Thank you for subscribing!");
        emailInput.value = "";
    }
});
