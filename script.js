/* =========================================
   JENBEAUTY STORE
   MAIN JAVASCRIPT
========================================= */


/* =========================================
   1. STORE CONFIGURATION
========================================= */

// JENBEAUTY STORE — WhatsApp business number
const WHATSAPP_NUMBER = "2348169343878";


/* =========================================
   2. CURRENCY FORMATTER
========================================= */

const money = amount => new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0
}).format(amount);


/* =========================================
   3. HTML ESCAPE FUNCTION
========================================= */

const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
}[c]));


/* =========================================
   4. DEFAULT PRODUCTS
========================================= */

const defaultProducts = [
    {
        id: 1,
        name: "Vitamin C Face Serum",
        category: "Skincare",
        price: 12500,
        description: "A brightening serum for radiant-looking skin.",
        image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700"
    },
    {
        id: 2,
        name: "Hydrating Face Moisturizer",
        category: "Skincare",
        price: 9500,
        description: "Everyday hydration for soft, comfortable skin.",
        image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=700"
    },
    {
        id: 3,
        name: "Gentle Facial Cleanser",
        category: "Skincare",
        price: 7500,
        description: "A gentle daily cleanser for a fresh skin feel.",
        image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=700"
    },
    {
        id: 4,
        name: "Nourishing Hair Oil",
        category: "Haircare",
        price: 8000,
        description: "Hair oil for a nourished, smooth-looking finish.",
        image: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700"
    },
    {
        id: 5,
        name: "Beauty Makeup Set",
        category: "Makeup",
        price: 18000,
        description: "Beauty essentials for your makeup routine.",
        image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=700"
    },
    {
        id: 6,
        name: "Luxury Body Lotion",
        category: "Bodycare",
        price: 11000,
        description: "Daily moisture for soft, smooth-looking skin.",
        image: "https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=700"
    }
];


/* =========================================
   5. LOCAL STORAGE
========================================= */

function loadData(k, f) {
    try {
        return JSON.parse(localStorage.getItem(k)) || f;
    } catch {
        return f;
    }
}


// Load saved store information
let products = loadData("jenbeauty_products", defaultProducts);
let cart = loadData("jenbeauty_cart", []);
let orders = loadData("jenbeauty_orders", []);


/* =========================================
   6. DOM SELECTOR
========================================= */

const $ = id => document.getElementById(id);


/* =========================================
   7. SAVE STORE DATA
========================================= */

function saveData() {
    localStorage.setItem(
        "jenbeauty_products",
        JSON.stringify(products)
    );

    localStorage.setItem(
        "jenbeauty_cart",
        JSON.stringify(cart)
    );

    localStorage.setItem(
        "jenbeauty_orders",
        JSON.stringify(orders)
    );
}


/* =========================================
   8. DISPLAY PRODUCTS
========================================= */

function displayProducts() {
    const list = $("product-list");

    if (!list) return;

    const search = $("search-input").value.toLowerCase();
    const category = $("category-filter").value;

    const filtered = products.filter(p =>
        (
            p.name.toLowerCase().includes(search) ||
            p.description.toLowerCase().includes(search)
        ) &&
        (
            category === "All" ||
            p.category === category
        )
    );

    $("empty-message").hidden = filtered.length > 0;

    list.innerHTML = filtered.map(p => `
        <article class="product-card">

            <img
                src="${escapeHTML(p.image)}"
                alt="${escapeHTML(p.name)}"
                loading="lazy"
                onerror="this.src='https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty'"
            >

            <div class="product-info">

                <span class="category">
                    ${escapeHTML(p.category)}
                </span>

                <h3>
                    ${escapeHTML(p.name)}
                </h3>

                <p>
                    ${escapeHTML(p.description)}
                </p>

                <strong class="price">
                    ${money(p.price)}
                </strong>

                <button
                    class="add-button"
                    onclick="addToCart(${Number(p.id)})"
                >
                    Add to Cart +
                </button>

            </div>

        </article>
    `).join("");
}


/* =========================================
   9. ADD PRODUCTS TO CART
========================================= */

function addToCart(id) {
    const p = products.find(x => x.id === id);

    if (!p) return;

    const item = cart.find(x => x.id === id);

    item
        ? item.quantity++
        : cart.push({ id, quantity: 1 });

    saveData();
    updateCart();

    alert(p.name + " added to your cart!");
}


/* =========================================
   10. CALCULATE CART TOTAL
========================================= */

function getTotal() {
    return cart.reduce((s, i) => {
        const p = products.find(x => x.id === i.id);

        return s + (p ? p.price * i.quantity : 0);
    }, 0);
}


/* =========================================
   11. UPDATE SHOPPING CART
========================================= */

function updateCart() {

    cart = cart.filter(i =>
        products.some(p => p.id === i.id)
    );

    const count = cart.reduce(
        (s, i) => s + i.quantity,
        0
    );

    if ($("cart-count")) {
        $("cart-count").textContent = count;
    }

    const box = $("cart-items");

    if (box) {

        box.innerHTML = cart.length
            ? cart.map(i => {

                const p = products.find(x => x.id === i.id);

                return `
                    <div class="cart-item">

                        <div>
                            <h4>${escapeHTML(p.name)}</h4>

                            <p>
                                ${money(p.price * i.quantity)}
                            </p>
                        </div>

                        <div class="quantity-controls">

                            <button onclick="changeQuantity(${i.id},-1)">
                                −
                            </button>

                            <span>${i.quantity}</span>

                            <button onclick="changeQuantity(${i.id},1)">
                                +
                            </button>

                            <button
                                class="remove-btn"
                                onclick="removeFromCart(${i.id})"
                            >
                                ✕
                            </button>

                        </div>

                    </div>
                `;

            }).join("")
            : "<p>Your cart is currently empty.</p>";
    }

    if ($("cart-total")) {
        $("cart-total").textContent = money(getTotal());
    }

    if ($("checkout-total")) {
        $("checkout-total").textContent = money(getTotal());
    }

    saveData();
}


/* =========================================
   12. CHANGE PRODUCT QUANTITY
========================================= */

function changeQuantity(id, n) {
    const i = cart.find(x => x.id === id);

    if (!i) return;

    i.quantity += n;

    if (i.quantity <= 0) {
        removeFromCart(id);
    } else {
        updateCart();
    }
}


/* =========================================
   13. REMOVE PRODUCT FROM CART
========================================= */

function removeFromCart(id) {
    cart = cart.filter(x => x.id !== id);

    updateCart();
}


/* =========================================
   14. OPEN SHOPPING CART
========================================= */

function openCart() {
    $("cart-panel")?.classList.add("show");
    $("cart-overlay")?.classList.add("show");
}


/* =========================================
   15. CLOSE SHOPPING CART
========================================= */

function closeCart() {
    $("cart-panel")?.classList.remove("show");
    $("cart-overlay")?.classList.remove("show");
}


/* =========================================
   16. OPEN CHECKOUT
========================================= */

function openCheckout() {

    if (!cart.length) {
        return alert("Your cart is empty. Please add products first.");
    }

    closeCart();

    $("checkout-modal").classList.add("show");

    updateCart();
}


/* =========================================
   17. CLOSE CHECKOUT
========================================= */

function closeCheckout() {
    $("checkout-modal")?.classList.remove("show");
}


/* =========================================
   18. PRODUCT SEARCH AND FILTER
========================================= */

$("search-input")?.addEventListener(
    "input",
    displayProducts
);

$("category-filter")?.addEventListener(
    "change",
    displayProducts
);


/* =========================================
   19. CHECKOUT AND WHATSAPP ORDERS
========================================= */

$("checkout-form")?.addEventListener("submit", function(e) {

    e.preventDefault();

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
        return alert(
            "Please configure your WhatsApp business number in script.js first."
        );
    }

    if (!cart.length) {
        return alert("Your cart is empty.");
    }

    const name = $("customer-name").value.trim();
    const phone = $("customer-phone").value.trim();
    const address = $("customer-address").value.trim();
    const note = $("customer-note").value.trim();

    if (!name || !phone || !address) {
        return alert("Please complete all required details.");
    }

    const total = getTotal();

    const ref = "JB" + Date.now().toString().slice(-8);

    const lines = cart.map(i => {

        const p = products.find(x => x.id === i.id);

        return `${p.name} x ${i.quantity} = ${money(p.price * i.quantity)}`;
    });

    const message = [
        "HELLO JENBEAUTY!",
        "",
        "NEW CUSTOMER ORDER",
        "Order reference: " + ref,
        "",
        "CUSTOMER DETAILS",
        "Name: " + name,
        "Phone: " + phone,
        "Delivery address: " + address,
        "",
        "ORDER ITEMS",
        ...lines,
        "",
        "TOTAL: " + money(total),
        "",
        "Additional note: " + (note || "None"),
        "",
        "Please confirm product availability, delivery charges and payment details."
    ].join("\n");

    orders.push({
        orderNumber: ref,
        name,
        phone,
        address,
        items: cart.map(i => ({ ...i })),
        total,
        date: new Date().toISOString()
    });

    saveData();

    window.open(
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message),
        "_blank"
    );

    cart = [];

    saveData();
    updateCart();
    closeCheckout();

    this.reset();

    updateAdmin();

    alert(
        "Your order has been prepared. Complete sending it in WhatsApp."
    );

});


/* =========================================
   20. ADMIN CONFIGURATION
========================================= */

const ADMIN_PIN = "1234";


/* =========================================
   21. OPEN ADMIN PANEL
========================================= */

function openAdmin() {
    $("admin-modal")?.classList.add("show");
}


/* =========================================
   22. CLOSE ADMIN PANEL
========================================= */

function closeAdmin() {
    $("admin-modal")?.classList.remove("show");
}


/* =========================================
   23. ADMIN LOGIN
========================================= */

$("admin-login")?.addEventListener("submit", function(e) {

    e.preventDefault();

    if ($("admin-password").value === ADMIN_PIN) {

        $("admin-dashboard").hidden = false;
        $("admin-login").hidden = true;

        updateAdmin();

    } else {

        alert("Incorrect PIN. Please try again.");

    }

});


/* =========================================
   24. ADMIN LOGOUT
========================================= */

function adminLogout() {

    $("admin-dashboard").hidden = true;
    $("admin-login").hidden = false;
    $("admin-password").value = "";

    closeAdmin();
}


/* =========================================
   25. UPDATE ADMIN DASHBOARD
========================================= */

function updateAdmin() {

    if (!$("admin-product-count")) return;

    $("admin-product-count").textContent = products.length;

    $("admin-order-count").textContent = orders.length;

    $("admin-product-list").innerHTML = products.map(p => `

        <div class="admin-product">

            <span>
                ${escapeHTML(p.name)} — ${money(p.price)}
            </span>

            <button onclick="deleteProduct(${Number(p.id)})">
                Delete
            </button>

        </div>

    `).join("");
}


/* =========================================
   26. ADD NEW PRODUCTS
========================================= */

$("product-form")?.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = $("product-name").value.trim();

    const category = $("product-category").value;

    const price = Number($("product-price").value);

    const image = $("product-image").value.trim();

    const description = $("product-description").value.trim();

    if (
        !name ||
        !description ||
        !Number.isFinite(price) ||
        price <= 0
    ) {
        return alert("Please enter valid product information.");
    }

    if (image && !/^https?:\/\//i.test(image)) {
        return alert("Please enter a valid image URL.");
    }

    products.push({
        id: Date.now(),
        name,
        category,
        price,
        image: image || "https://placehold.co/600x400/f9e8ed/a84f69?text=JenBeauty",
        description
    });

    saveData();

    displayProducts();
    updateAdmin();

    this.reset();

    alert("New product added successfully!");

});


/* =========================================
   27. DELETE PRODUCTS
========================================= */

function deleteProduct(id) {

    if (!confirm("Are you sure you want to delete this product?")) {
        return;
    }

    products = products.filter(p => p.id !== id);

    cart = cart.filter(i => i.id !== id);

    saveData();

    displayProducts();
    updateCart();
    updateAdmin();
}


/* =========================================
   28. CONTACT WHATSAPP
========================================= */

$("contact-whatsapp")?.addEventListener("click", function(e) {

    if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {

        e.preventDefault();

        alert("Please configure your WhatsApp number in script.js.");

        return;
    }

    this.href =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(
            "Hello JenBeauty! I would like to make an enquiry."
        );

});


/* =========================================
   29. MOBILE NAVIGATION
========================================= */

function toggleMenu() {
    $("main-nav")?.classList.toggle("open");
}


/* =========================================
   30. INITIALIZE STORE
========================================= */

displayProducts();

updateCart();


/* =========================================
   31. JENBEAUTY ASSISTANT CHATBOT
========================================= */

/* Local rule-based customer support chatbot */

(function initJenBeautyAssistant() {

    // CHAT ELEMENTS

    const launcher = document.getElementById("jb-chat-launcher");

    const panel = document.getElementById("jb-chat-widget");

    const closeBtn = document.getElementById("jb-chat-close");

    const messages = document.getElementById("jb-chat-messages");

    const form = document.getElementById("jb-chat-form");

    const input = document.getElementById("jb-chat-input");

    const quick = document.getElementById("jb-chat-quick");


    // CHECK REQUIRED ELEMENTS

    if (!launcher || !panel || !messages || !form || !input) {
        return;
    }


    /* =====================================
       32. OPEN CHAT WINDOW
    ===================================== */

    const open = () => {

        panel.classList.add("open");

        panel.setAttribute("aria-hidden", "false");

        launcher.setAttribute("aria-expanded", "true");

        input.focus();

    };


    /* =====================================
       33. CLOSE CHAT WINDOW
    ===================================== */

    const close = () => {

        panel.classList.remove("open");

        panel.setAttribute("aria-hidden", "true");

        launcher.setAttribute("aria-expanded", "false");

        launcher.focus();

    };


    /* =====================================
       34. CHAT LAUNCHER EVENT
    ===================================== */

    launcher.addEventListener("click", () =>
        panel.classList.contains("open")
            ? close()
            : open()
    );

    closeBtn?.addEventListener("click", close);


    /* =====================================
       35. ADD CHAT MESSAGE
    ===================================== */

    function addMessage(text, who = "bot") {

        const wrap = document.createElement("div");

        wrap.className = "jb-chat-message " + who;

        if (who === "bot") {

            const name = document.createElement("span");

            name.className = "jb-message-name";

            name.textContent = "JenBeauty Assistant";

            wrap.appendChild(name);

        }

        const p = document.createElement("p");

        p.textContent = text;

        wrap.appendChild(p);

        messages.appendChild(wrap);

        messages.scrollTop = messages.scrollHeight;

    }


    /* =====================================
       36. PRODUCT RECOMMENDATIONS
    ===================================== */

    function addProductRecommendations(category) {

        const available = Array.isArray(products)
            ? products
            : [];

        const matches = available.filter(p =>
            !category ||
            String(p.category).toLowerCase() === category
        );

        const chosen = matches.slice(0, 3);

        if (!chosen.length) {

            addMessage(
                "I could not find a matching item in the current catalogue. Please visit our Products page or message our team on WhatsApp."
            );

            return;
        }

        const wrap = document.createElement("div");

        wrap.className = "jb-chat-message bot";

        const name = document.createElement("span");

        name.className = "jb-message-name";

        name.textContent = "JenBeauty Assistant";

        wrap.appendChild(name);

        const p = document.createElement("p");

        p.textContent =
            "Here are a few options currently listed in our store:";

        wrap.appendChild(p);

        chosen.forEach(item => {

            const card = document.createElement("span");

            card.className = "jb-chat-product";

            const strong = document.createElement("strong");

            strong.textContent = item.name;

            const small = document.createElement("small");

            small.textContent =
                money(Number(item.price) || 0) +
                " · " +
                item.category;

            card.append(strong, small);

            wrap.appendChild(card);

        });

        messages.appendChild(wrap);

        messages.scrollTop = messages.scrollHeight;

    }


    /* =====================================
       37. WHATSAPP SUPPORT LINK
    ===================================== */

    function supportLink() {

        const a = document.createElement("a");

        a.className = "jb-chat-link";

        a.href =
            "https://wa.me/" +
            WHATSAPP_NUMBER +
            "?text=" +
            encodeURIComponent(
                "Hello JenBeauty, I need customer support."
            );

        a.target = "_blank";

        a.rel = "noopener";

        a.textContent = "Chat with JenBeauty on WhatsApp";

        const wrap = document.createElement("div");

        wrap.className = "jb-chat-message bot";

        const p = document.createElement("p");

        p.textContent =
            "A member of our team can help you personally. ";

        p.appendChild(a);

        wrap.appendChild(p);

        messages.appendChild(wrap);

        messages.scrollTop = messages.scrollHeight;

    }


    /* =====================================
       38. CHATBOT RESPONSE ENGINE
    ===================================== */

    function reply(raw) {

        const t = raw.toLowerCase().trim();


        // GREETINGS

        if (
            /\b(hi|hello|hey|good morning|good afternoon|good evening)\b/.test(t)
        ) {

            return addMessage(
                "Hello beautiful! ♡ Welcome to JenBeauty. Are you looking for skincare, haircare, makeup, bodycare or help with an order?"
            );

        }


        // THANK YOU

        if (
            /\b(thank|thanks|thank you)\b/.test(t)
        ) {

            return addMessage(
                "You are very welcome! Thank you for choosing JenBeauty. ♡"
            );

        }


        // ORDERS

        if (
            /\b(order|buy|purchase|how to order|place an order|checkout)\b/.test(t)
        ) {

            return addMessage(
                "To order, browse our Products page, add your favourites to the cart and select “Continue to order”. Enter your details and send the order through WhatsApp. Our team will confirm availability, delivery charges and payment details."
            );

        }


        // DELIVERY

        if (
            /\b(delivery|shipping|dispatch|deliver)\b/.test(t)
        ) {

            return addMessage(
                "Delivery arrangements and charges depend on your location and order. Please send our team your delivery location on WhatsApp so we can confirm the details before dispatch."
            );

        }


        // PAYMENT

        if (
            /\b(payment|pay|transfer|bank|card)\b/.test(t)
        ) {

            return addMessage(
                "Payment instructions are confirmed by our team after checking your order and product availability. Please do not send money to an unverified account."
            );

        }


        // ORDER TRACKING

        if (
            /\b(track|status|where is my|my order)\b/.test(t)
        ) {

            return addMessage(
                "For an order update, please share your order reference with our support team on WhatsApp. I cannot access live order or delivery records from this chat."
            );

        }


        // HUMAN SUPPORT

        if (
            /\b(human|agent|support|representative|contact|whatsapp|person)\b/.test(t)
        ) {

            supportLink();

            return;

        }


        // GENERAL PRODUCTS AND PRICES

        if (
            /\b(price|cost|catalogue|catalog|products|product|available|shop)\b/.test(t)
        ) {

            addProductRecommendations("");

            return;

        }


        // HAIRCARE

        if (
            /\b(hair|haircare|hair care|oil|shampoo|conditioner)\b/.test(t)
        ) {

            addMessage(
                "For haircare, start by choosing products that suit your hair and scalp needs. Here are the haircare items currently in our catalogue:"
            );

            addProductRecommendations("haircare");

            return;

        }


        // MAKEUP

        if (
            /\b(makeup|make-up|foundation|lipstick|cosmetic)\b/.test(t)
        ) {

            addMessage(
                "Looking for makeup? Here are the makeup items currently listed in our store:"
            );

            addProductRecommendations("makeup");

            return;

        }


        // BODYCARE

        if (
            /\b(body|bodycare|body care|lotion|moistur|dry skin)\b/.test(t)
        ) {

            addMessage(
                "For bodycare, a gentle moisturising product can help support skin comfort. Here are our current bodycare listings:"
            );

            addProductRecommendations("bodycare");

            return;

        }


        // SKINCARE

        if (
            /\b(skin|skincare|face|serum|cleanser|acne|pimple|dark spot|glow|routine|oily|sensitive)\b/.test(t)
        ) {

            addMessage(
                "I can help you explore general skincare options. A simple routine often includes a gentle cleanser, moisturiser and broad-spectrum sunscreen in the daytime. Introduce new products one at a time and patch-test first. Here are our skincare listings:"
            );

            addProductRecommendations("skincare");

            return;

        }


        // PRODUCT RECOMMENDATIONS

        if (
            /\b(recommend|suggest|which|best)\b/.test(t)
        ) {

            return addMessage(
                "I can help narrow it down. Are you interested in skincare, haircare, makeup or bodycare? You can also tell me what kind of product you are looking for."
            );

        }


        // DEFAULT RESPONSE

        addMessage(
            "Thanks for your message! I can help with product recommendations, skincare basics, prices, orders, delivery and payment information. Try asking “Show me skincare products” or choose “Talk to support” to reach our team."
        );

    }


    /* =====================================
       39. SEND CHAT MESSAGE
    ===================================== */

    function send(text) {

        const value = String(text || "").trim();

        if (!value) return;

        addMessage(value, "user");

        reply(value);

    }


    /* =====================================
       40. CHAT FORM SUBMISSION
    ===================================== */

    form.addEventListener("submit", e => {

        e.preventDefault();

        send(input.value);

        input.value = "";

        input.focus();

    });


    /* =====================================
       41. QUICK REPLY BUTTONS
    ===================================== */

    quick?.addEventListener("click", e => {

        const button = e.target.closest("button[data-chat]");

        if (button) {
            send(button.dataset.chat);
        }

    });

})();
