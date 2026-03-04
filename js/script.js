




// V4

let editIndex = null;
let editMode = false;

let isAdmin = false;

// Load saved products
const savedProducts = localStorage.getItem("products");

if (savedProducts) {
    PRODUCTS.length = 0;
    PRODUCTS.push(...JSON.parse(savedProducts));
}


// ================= NAVBAR TOGGLE =================
const menuToggle = document.getElementById('menuToggle');
const navLinks = document.getElementById('navLinks');

if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}


// ================= SCROLL ANIMATION =================
const animatedSections = document.querySelectorAll(".animate");

function revealOnScroll() {
    animatedSections.forEach(section => {
        const sectionTop = section.getBoundingClientRect().top;
        if (sectionTop < window.innerHeight - 100) {
            section.classList.add("show");
        }
    });
}

window.addEventListener("scroll", revealOnScroll);
window.addEventListener("load", revealOnScroll);


// ================= TESTIMONIALS SLIDER =================
let currentSlide = 0;
const testimonials = document.querySelectorAll(".testimonial");

function showSlide(index) {
    testimonials.forEach((item, i) => {
        item.classList.remove("active");
        if (i === index) {
            item.classList.add("active");
        }
    });
}

if (testimonials.length > 0) {
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }, 3000);
}


// ================= PRODUCT FILTERING =================

let currentFilter = "all";
let currentSearch = "";

function updateProducts() {

    const filteredProducts = PRODUCTS.filter(product => {

        const matchCategory =
            currentFilter === "all" || product.category === currentFilter;

        const matchSearch =
            product.title.toLowerCase().includes(currentSearch);

        return matchCategory && matchSearch;

    });

    renderProducts(filteredProducts);

}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        currentFilter = button.dataset.filter;

        updateProducts();

    });

});

// searchlogic 

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("input", function () {

    currentSearch = this.value.toLowerCase();

    updateProducts();

});



// Modal Logic
const modal = document.getElementById("productModal");
const modalTitle = document.getElementById("modalTitle");
const closeBtn = document.querySelector(".close");
const viewButtons = document.querySelectorAll(".view-btn");

viewButtons.forEach(btn => {
    btn.addEventListener("click", () => {
        const productTitle = btn.parentElement.querySelector("h3").textContent;
        modalTitle.textContent = productTitle;
        modal.style.display = "flex";
    });
});

closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
});

window.addEventListener("click", (e) => {
    if (e.target === modal) {
        modal.style.display = "none";
    }
});


// Apply Config Data
document.querySelectorAll(".dynamic-phone").forEach(el => {
    el.textContent = SITE_CONFIG.phone;
});

document.querySelectorAll(".dynamic-whatsapp").forEach(el => {
    el.href = "https://wa.me/" + SITE_CONFIG.whatsapp;
});


document.documentElement.style.setProperty('--primary', SITE_CONFIG.primaryColor);
document.documentElement.style.setProperty('--accent', SITE_CONFIG.accentColor);




// dynamic product add

const productGrid = document.getElementById("productGrid");
// if (!productGrid) return;

function renderProducts(products) {

    productGrid.innerHTML = "";

    products.forEach(product => {

        const card = document.createElement("div");
        card.className = `product-card ${product.category}`;

        card.innerHTML = `
    <div class="badge">${product.discount}</div>
    
    <img src="${product.image}" alt="${product.title}">
    ${product.stock === "out" ? `<div class="stock">Out of Stock</div>` : ""}
    
    <h3>${product.title}</h3>
    
    <div class="price-box">
    <span class="old-price">₹${product.oldPrice}</span>
    <span class="new-price">₹${product.price}</span>
    </div>
    
    <div class="emi">No Cost EMI Available</div>
    
    <div class="btn-group">
    <a href="#" class="btn dynamic-whatsapp">Enquire</a>
    <button class="view-btn">View Details</button>
    </div>
    
    ${isAdmin ? `
        <div class="admin-controls">
        <button class="edit-btn">Edit</button>
        <button class="delete-btn">Delete</button>
        </div>
        ` : ""}
    `;

        productGrid.appendChild(card);


        // DELETE
        const deleteBtn = card.querySelector(".delete-btn");

        if (deleteBtn) {

            deleteBtn.addEventListener("click", () => {

                if (!isAdmin) return;

                const confirmDelete = confirm("Delete this product?");
                if (!confirmDelete) return;

                const index = PRODUCTS.indexOf(product);

                PRODUCTS.splice(index, 1);

                localStorage.setItem("products", JSON.stringify(PRODUCTS));

                updateProducts();

            });

        }

        // EDIT
        const editBtn = card.querySelector(".edit-btn");

        if (editBtn) {

            editBtn.addEventListener("click", () => {

                document.getElementById("pTitle").value = product.title;
                document.getElementById("pPrice").value = product.price;
                document.getElementById("pOldPrice").value = product.oldPrice;

                uploadedImage = product.image;
                document.getElementById("imagePreview").src = product.image;

                document.getElementById("pCategory").value = product.category;

                adminPanel.classList.add("show");

                editIndex = PRODUCTS.indexOf(product);
                editMode = true;

                addBtn.textContent = "Update Product";

            });

        }

    });

    document.querySelectorAll(".dynamic-whatsapp").forEach(el => {
        el.href = "https://wa.me/" + SITE_CONFIG.whatsapp;
    });

}
updateProducts();

renderProducts(PRODUCTS);


// admin login

document.addEventListener("DOMContentLoaded", function () {

    const adminLoginBtn = document.getElementById("adminLoginBtn");
    const loginModal = document.getElementById("loginModal");

    if (adminLoginBtn) {
        adminLoginBtn.addEventListener("click", () => {
            loginModal.style.display = "flex";
        });
    }

});
// admin login

const addBtn = document.getElementById("addProductBtn");
addBtn.addEventListener("click", () => {

    const newProduct = {
        title: document.getElementById("pTitle").value,
        price: document.getElementById("pPrice").value,
        oldPrice: document.getElementById("pOldPrice").value,
        // image: document.getElementById("pImage").value,
        image: uploadedImage,
        category: document.getElementById("pCategory").value,
        stock: document.getElementById("pStock").value,
        discount: "NEW"

    };

    if (editMode) {

        PRODUCTS[editIndex] = newProduct;

        editMode = false;
        editIndex = null;

        // button text reset
        addBtn.textContent = "Add Product";

    } else {

        PRODUCTS.push(newProduct);

    }

    localStorage.setItem("products", JSON.stringify(PRODUCTS));

    updateProducts();

    adminPanel.classList.remove("show");

});


// preview img 

let uploadedImage = "";

const imageInput = document.getElementById("pImage");

imageInput.addEventListener("change", function () {

    const file = this.files[0];

    if (!file) return;

    const reader = new FileReader();

    reader.onload = function (e) {

        uploadedImage = e.target.result;

        document.getElementById("imagePreview").src = uploadedImage;

    };

    reader.readAsDataURL(file);

});


// Drag and drop 


if (isAdmin) {

    new Sortable(productGrid, {

        animation: 150,

        onEnd: function () {

            const newOrder = [];

            document.querySelectorAll(".product-card").forEach(card => {

                const title = card.querySelector("h3").textContent;

                const product = PRODUCTS.find(p => p.title === title);

                newOrder.push(product);

            });

            PRODUCTS.length = 0;

            PRODUCTS.push(...newOrder);

            localStorage.setItem("products", JSON.stringify(PRODUCTS));

        }

    });

}



// admin login modal logic

const ADMIN_PASSWORD = "1234";

const loginModal = document.getElementById("loginModal");
const loginBtn = document.getElementById("loginBtn");
const adminLoginBtn = document.getElementById("adminLoginBtn");

adminLoginBtn.addEventListener("click", () => {

    loginModal.style.display = "flex";

});


loginBtn.addEventListener("click", () => {

    const password = document.getElementById("adminPassword").value;
    if (password === ADMIN_PASSWORD) {

        isAdmin = true;   // 👈 admin mode on

        loginModal.style.display = "none";

        adminPanel.classList.add("show");

        updateProducts(); // cards refresh

    } else {

        alert("Wrong Password");

    }

});