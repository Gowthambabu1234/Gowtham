// --- Product Database ---
const PRODUCTS = [
    {
        id: "chitti-companion",
        title: "Chitti Companion Pro",
        category: "companions",
        price: 999.00,
        rating: 4.9,
        reviews: 128,
        image: "assets/chitti_companion.png",
        badge: "Best Seller",
        desc: "Your intelligent desktop sidekick. With an integrated custom neural processing unit, Chitti Companion can assist you with coding, scheduling, smart home automation, and display real-time expressions on its high-fidelity LED interface.",
        specs: {
            "Processor": "Chitti NPU v2",
            "Battery": "18 Hours Active",
            "Connectivity": "Wi-Fi 7, Bluetooth 5.4",
            "Material": "Recycled Titanium & Polycarbonate"
        }
    },
    {
        id: "chitti-glasses",
        title: "Chitti Glass Pro",
        category: "wearables",
        price: 499.00,
        rating: 4.8,
        reviews: 94,
        image: "assets/chitti_glasses.png",
        badge: "Trending",
        desc: "Experience the next level of reality. The Chitti Glass Pro projects lightweight, high-density holographic interfaces onto your field of vision. Fits like classic eyewear with carbon-fiber temples and photochromic lenses.",
        specs: {
            "Display": "Micro-OLED Holographic",
            "Battery": "8 Hours Runtime",
            "NPU": "Chitti Glass Core v1",
            "Weight": "42 grams"
        }
    },
    {
        id: "chitti-watch",
        title: "Chitti Chrono Wear",
        category: "wearables",
        price: 299.00,
        rating: 4.7,
        reviews: 112,
        image: "assets/chitti_watch.png",
        badge: "Popular",
        desc: "A premium timepiece featuring real-time biometrics, cellular quantum connectivity, and an interactive micro-holographic face. The ultimate health and communication tool for the modern professional.",
        specs: {
            "Bezel": "Grade 5 Titanium",
            "Sensor": "Quantum Photodiode Array",
            "Water Resistance": "100m Deep",
            "Charging": "Over-the-air Resonant"
        }
    },
    {
        id: "chitti-hub",
        title: "Chitti Nexus Hub",
        category: "smart-home",
        price: 199.00,
        rating: 4.6,
        reviews: 81,
        image: "assets/chitti_hub.png",
        badge: "Essential",
        desc: "The heart of your smart environment. The Nexus Hub communicates with all your smart appliances, security channels, and lighting systems, organizing them under Chitti's intuitive local AI engine.",
        specs: {
            "Range": "5,000 sq ft Coverage",
            "Security": "Quantum Encrypted Core",
            "Processor": "Chitti Home chip S1",
            "Ports": "Dual USB-C, Optical Out"
        }
    },
    {
        id: "chitti-earbuds",
        title: "Chitti SoundSync Earbuds",
        category: "wearables",
        price: 149.00,
        rating: 4.9,
        reviews: 165,
        image: "assets/chitti_earbuds.png",
        badge: "Top Rated",
        desc: "Neural noise-canceling audio designed to synchronize with your focus levels. Features deep bass drivers, adaptive ambient passthrough, and custom fit sensor nozzles.",
        specs: {
            "Driver": "11mm Dynamic Bio-driver",
            "Battery": "36 Hours with Case",
            "ANC": "Adaptive Neural Isolation",
            "Codec": "HD Lossless Quantum Audio"
        }
    },
    {
        id: "chitti-matrix",
        title: "Chitti Matrix Core",
        category: "smart-home",
        price: 349.00,
        rating: 4.5,
        reviews: 57,
        image: "assets/chitti_hub.png", // Reuse the Hub image which represents home gear beautifully
        badge: "Power User",
        desc: "A high-performance neural computing server for smart homes that hosts offline machine learning models. Enables local speech synthesis, offline security analytics, and automated drone docking commands.",
        specs: {
            "Memory": "32GB Unified Neural RAM",
            "Processor": "Chitti Home chip Ultra",
            "Cooling": "Passive Graphene Chamber",
            "Power": "65W USB-C PD"
        }
    }
];

// --- Application State ---
let state = {
    cart: JSON.parse(localStorage.getItem("chitti_cart")) || [],
    wishlist: JSON.parse(localStorage.getItem("chitti_wishlist")) || [],
    activeCategory: "all",
    searchQuery: "",
    sortBy: "featured",
    theme: localStorage.getItem("chitti_theme") || "dark",
    discountPercent: 0,
    appliedPromoCode: ""
};

// --- DOM Elements ---
const elements = {
    header: document.getElementById("main-header"),
    logoHome: document.getElementById("logo-home"),
    productGrid: document.getElementById("product-grid"),
    searchInput: document.getElementById("search-input"),
    themeToggle: document.getElementById("theme-toggle"),
    themeIconLight: document.getElementById("theme-icon-light"),
    themeIconDark: document.getElementById("theme-icon-dark"),
    wishlistBtn: document.getElementById("wishlist-btn"),
    wishlistCount: document.getElementById("wishlist-count"),
    cartBtn: document.getElementById("cart-btn"),
    cartCount: document.getElementById("cart-count"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    navLinks: document.getElementById("nav-links"),
    
    // Cart Drawer
    cartDrawerBackdrop: document.getElementById("cart-drawer-backdrop"),
    closeCartDrawerBtn: document.getElementById("close-cart-drawer"),
    cartDrawerBody: document.getElementById("cart-drawer-body"),
    couponInput: document.getElementById("coupon-input"),
    applyCouponBtn: document.getElementById("apply-coupon-btn"),
    couponStatus: document.getElementById("coupon-status"),
    cartSubtotal: document.getElementById("cart-subtotal"),
    discountRow: document.getElementById("discount-row"),
    cartDiscount: document.getElementById("cart-discount"),
    cartShipping: document.getElementById("cart-shipping"),
    cartTax: document.getElementById("cart-tax"),
    cartTotal: document.getElementById("cart-total"),
    proceedCheckoutBtn: document.getElementById("proceed-checkout-btn"),
    
    // Details Modal
    detailsModalBackdrop: document.getElementById("details-modal-backdrop"),
    closeDetailsModalBtn: document.getElementById("close-details-modal"),
    modalImage: document.getElementById("modal-product-image"),
    modalBadge: document.getElementById("modal-product-badge"),
    modalTitle: document.getElementById("modal-product-title"),
    modalStars: document.getElementById("modal-product-stars"),
    modalRatingCount: document.getElementById("modal-product-rating-count"),
    modalPrice: document.getElementById("modal-product-price"),
    modalDesc: document.getElementById("modal-product-desc"),
    modalSpecs: document.getElementById("modal-product-specs"),
    modalQtyMinus: document.getElementById("modal-qty-minus"),
    modalQtyPlus: document.getElementById("modal-qty-plus"),
    modalQtyNum: document.getElementById("modal-qty-num"),
    modalAddCartBtn: document.getElementById("modal-add-cart-btn"),
    
    // Checkout Modal
    checkoutModalBackdrop: document.getElementById("checkout-modal-backdrop"),
    closeCheckoutModalBtn: document.getElementById("close-checkout-modal"),
    checkoutFormScreen: document.getElementById("checkout-form-screen"),
    checkoutSuccessScreen: document.getElementById("checkout-success-screen"),
    checkoutBillingForm: document.getElementById("checkout-billing-form"),
    
    // Live CC fields
    cardNameInput: document.getElementById("card-holder-name"),
    cardNumberInput: document.getElementById("card-number"),
    cardExpiryInput: document.getElementById("card-expiry"),
    cardCvvInput: document.getElementById("card-cvv"),
    ccNameDisplay: document.getElementById("cc-name-display"),
    ccNumDisplay: document.getElementById("cc-num-display"),
    ccExpiryDisplay: document.getElementById("cc-expiry-display"),
    
    // Checkout Summary
    checkoutSubtotal: document.getElementById("checkout-subtotal"),
    checkoutDiscountRow: document.getElementById("checkout-discount-row"),
    checkoutDiscount: document.getElementById("checkout-discount"),
    checkoutShipping: document.getElementById("checkout-shipping"),
    checkoutTax: document.getElementById("checkout-tax"),
    checkoutTotal: document.getElementById("checkout-total"),
    
    // Receipt Elements
    receiptTrackNum: document.getElementById("receipt-track-num"),
    receiptCustomerName: document.getElementById("receipt-customer-name"),
    receiptAddress: document.getElementById("receipt-address"),
    receiptTotalPaid: document.getElementById("receipt-total-paid"),
    successDismissBtn: document.getElementById("success-dismiss-btn"),
    
    // Categories & Filter Selection
    categoryTabs: document.getElementById("category-tabs"),
    sortSelect: document.getElementById("sort-select"),
    
    // Chatbot
    chatTrigger: document.getElementById("chat-trigger"),
    chatWindow: document.getElementById("chat-window"),
    chatMessages: document.getElementById("chat-messages"),
    chatUserInput: document.getElementById("chat-user-input"),
    sendChatBtn: document.getElementById("send-chat-btn"),
    quickReplyBtns: document.querySelectorAll(".quick-reply-btn")
};

// --- Modal Track variables ---
let currentDetailProductId = null;

// --- Initialize App ---
function init() {
    // Icons initialization
    lucide.createIcons();
    
    // Set active theme
    document.documentElement.setAttribute("data-theme", state.theme);
    updateThemeUI();
    
    // Render storefront elements
    renderCatalog();
    updateBadges();
    
    // Attach Event Listeners
    attachEventListeners();
}

// --- Render Products Catalog ---
function renderCatalog() {
    elements.productGrid.innerHTML = "";
    
    // Filter Products
    let filteredProducts = PRODUCTS.filter(p => {
        const categoryMatch = state.activeCategory === "all" || p.category === state.activeCategory;
        const searchMatch = p.title.toLowerCase().includes(state.searchQuery.toLowerCase()) || 
                            p.desc.toLowerCase().includes(state.searchQuery.toLowerCase()) ||
                            p.category.toLowerCase().includes(state.searchQuery.toLowerCase());
        return categoryMatch && searchMatch;
    });
    
    // Sort Products
    if (state.sortBy === "price-low") {
        filteredProducts.sort((a, b) => a.price - b.price);
    } else if (state.sortBy === "price-high") {
        filteredProducts.sort((a, b) => b.price - a.price);
    } else if (state.sortBy === "rating") {
        filteredProducts.sort((a, b) => b.rating - a.rating);
    }
    
    if (filteredProducts.length === 0) {
        elements.productGrid.innerHTML = `
            <div class="empty-catalog">
                <i data-lucide="compass"></i>
                <h3>No futuristic tech matches your query</h3>
                <p style="color: var(--text-muted); margin-top: 8px;">Try refining your categories or search keywords.</p>
            </div>
        `;
        lucide.createIcons();
        return;
    }
    
    filteredProducts.forEach(product => {
        const isWished = state.wishlist.includes(product.id);
        const card = document.createElement("div");
        card.className = "product-card glassmorphism";
        card.setAttribute("data-product-id", product.id);
        
        card.innerHTML = `
            <div class="card-image-wrapper">
                <img src="${product.image}" alt="${product.title}" loading="lazy">
                <div class="card-badges">
                    <span class="badge">${product.badge}</span>
                </div>
                <button class="wishlist-toggle ${isWished ? 'active' : ''}" aria-label="Toggle Wishlist">
                    <i data-lucide="heart" style="${isWished ? 'fill: currentColor;' : ''}"></i>
                </button>
            </div>
            <div class="card-info">
                <div class="card-category">${product.category.replace('-', ' ')}</div>
                <h3 class="card-title">${highlightText(product.title, state.searchQuery)}</h3>
                <div class="card-rating">
                    <span class="stars">${renderStarsHTML(product.rating)}</span>
                    <span class="rating-count">(${product.reviews} reviews)</span>
                </div>
                <div class="card-footer">
                    <span class="card-price">$${product.price.toFixed(2)}</span>
                    <button class="add-cart-btn" aria-label="Add ${product.title} to Cart">
                        <i data-lucide="plus"></i>
                    </button>
                </div>
            </div>
        `;
        
        // Modal trigger when clicking on card body, image or title (not wishlist / cart buttons)
        card.querySelector(".card-image-wrapper img").addEventListener("click", () => openProductDetails(product.id));
        card.querySelector(".card-title").addEventListener("click", () => openProductDetails(product.id));
        
        // Wishlist click
        card.querySelector(".wishlist-toggle").addEventListener("click", (e) => {
            e.stopPropagation();
            toggleWishlist(product.id);
        });
        
        // Cart click
        card.querySelector(".add-cart-btn").addEventListener("click", (e) => {
            e.stopPropagation();
            addToCart(product.id, 1);
            showTemporaryBadgeAnimation(elements.cartBtn);
        });
        
        elements.productGrid.appendChild(card);
    });
    
    lucide.createIcons();
}

// Helper: highlight query text
function highlightText(text, query) {
    if (!query) return text;
    const regex = new RegExp(`(${query})`, 'gi');
    return text.replace(regex, `<mark style="background-color: var(--accent-cyan-glow); color: var(--text-primary); border-radius: 2px; padding: 0 2px;">$1</mark>`);
}

// Helper: render stars HTML
function renderStarsHTML(rating) {
    let stars = "";
    const full = Math.floor(rating);
    const half = rating % 1 >= 0.5;
    
    for (let i = 1; i <= 5; i++) {
        if (i <= full) {
            stars += '<i data-lucide="star" style="fill: currentColor; width: 14px; height: 14px; display: inline;"></i>';
        } else if (i === full + 1 && half) {
            stars += '<i data-lucide="star-half" style="fill: currentColor; width: 14px; height: 14px; display: inline;"></i>';
        } else {
            stars += '<i data-lucide="star" style="width: 14px; height: 14px; display: inline;"></i>';
        }
    }
    return stars;
}

// --- Cart Operations ---
function addToCart(productId, qty) {
    const existing = state.cart.find(item => item.id === productId);
    if (existing) {
        existing.quantity += qty;
    } else {
        state.cart.push({ id: productId, quantity: qty });
    }
    
    saveCart();
    updateBadges();
    renderCart();
}

function updateCartQty(productId, delta) {
    const item = state.cart.find(i => i.id === productId);
    if (!item) return;
    
    item.quantity += delta;
    if (item.quantity <= 0) {
        state.cart = state.cart.filter(i => i.id !== productId);
    }
    
    saveCart();
    updateBadges();
    renderCart();
}

function removeCartItem(productId) {
    state.cart = state.cart.filter(i => i.id !== productId);
    saveCart();
    updateBadges();
    renderCart();
}

function renderCart() {
    elements.cartDrawerBody.innerHTML = "";
    
    if (state.cart.length === 0) {
        elements.cartDrawerBody.innerHTML = `
            <div class="cart-empty-state">
                <i data-lucide="shopping-cart"></i>
                <p>Your quantum shopping cart is empty.</p>
                <button class="tech-btn" id="cart-start-shopping" style="margin-top: 10px;">Browse Future Tech</button>
            </div>
        `;
        document.getElementById("cart-start-shopping").addEventListener("click", () => {
            toggleCartDrawer(false);
            window.location.hash = "#catalog";
        });
        
        elements.cartSubtotal.innerText = "$0.00";
        elements.cartTax.innerText = "$0.00";
        elements.cartShipping.innerText = "$0.00";
        elements.cartTotal.innerText = "$0.00";
        elements.discountRow.style.display = "none";
        lucide.createIcons();
        return;
    }
    
    let subtotal = 0;
    
    state.cart.forEach(item => {
        const prod = PRODUCTS.find(p => p.id === item.id);
        if (!prod) return;
        
        const lineTotal = prod.price * item.quantity;
        subtotal += lineTotal;
        
        const cartItemEl = document.createElement("div");
        cartItemEl.className = "cart-item";
        cartItemEl.innerHTML = `
            <div class="cart-item-img">
                <img src="${prod.image}" alt="${prod.title}">
            </div>
            <div class="cart-item-details">
                <div>
                    <h4 class="cart-item-title">${prod.title}</h4>
                    <div class="cart-item-meta">$${prod.price.toFixed(2)} each</div>
                </div>
                <div class="cart-item-action">
                    <div class="qty-controls">
                        <button class="qty-btn" onclick="updateCartQty('${prod.id}', -1)"><i data-lucide="minus"></i></button>
                        <span class="qty-num">${item.quantity}</span>
                        <button class="qty-btn" onclick="updateCartQty('${prod.id}', 1)"><i data-lucide="plus"></i></button>
                    </div>
                    <span class="cart-item-price">$${lineTotal.toFixed(2)}</span>
                    <button class="remove-cart-item" onclick="removeCartItem('${prod.id}')" aria-label="Remove item"><i data-lucide="trash-2"></i></button>
                </div>
            </div>
        `;
        elements.cartDrawerBody.appendChild(cartItemEl);
    });
    
    // Billing Computations
    let discount = 0;
    if (state.discountPercent > 0) {
        discount = subtotal * (state.discountPercent / 100);
        elements.discountRow.style.display = "flex";
        elements.cartDiscount.innerText = `-$${discount.toFixed(2)}`;
    } else {
        elements.discountRow.style.display = "none";
    }
    
    const taxableSubtotal = subtotal - discount;
    const shipping = subtotal > 300 ? 0 : 15;
    const tax = taxableSubtotal * 0.08;
    const total = taxableSubtotal + shipping + tax;
    
    elements.cartSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    elements.cartShipping.innerText = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    elements.cartTax.innerText = `$${tax.toFixed(2)}`;
    elements.cartTotal.innerText = `$${total.toFixed(2)}`;
    
    // Sync to checkout modal values in real-time
    elements.checkoutSubtotal.innerText = `$${subtotal.toFixed(2)}`;
    if (discount > 0) {
        elements.checkoutDiscountRow.style.display = "flex";
        elements.checkoutDiscount.innerText = `-$${discount.toFixed(2)}`;
    } else {
        elements.checkoutDiscountRow.style.display = "none";
    }
    elements.checkoutShipping.innerText = shipping === 0 ? "FREE" : `$${shipping.toFixed(2)}`;
    elements.checkoutTax.innerText = `$${tax.toFixed(2)}`;
    elements.checkoutTotal.innerText = `$${total.toFixed(2)}`;
    
    lucide.createIcons();
}

function saveCart() {
    localStorage.setItem("chitti_cart", JSON.stringify(state.cart));
}

// Make accessible globally for onclick triggers in cart items
window.updateCartQty = updateCartQty;
window.removeCartItem = removeCartItem;

// --- Wishlist Operations ---
function toggleWishlist(productId) {
    const index = state.wishlist.indexOf(productId);
    if (index > -1) {
        state.wishlist.splice(index, 1);
    } else {
        state.wishlist.push(productId);
    }
    
    localStorage.setItem("chitti_wishlist", JSON.stringify(state.wishlist));
    updateBadges();
    
    // Re-render product cards to update status classes
    renderCatalog();
    showTemporaryBadgeAnimation(elements.wishlistBtn);
}

// --- Badge Animation Helpers ---
function updateBadges() {
    const totalCartItems = state.cart.reduce((sum, item) => sum + item.quantity, 0);
    elements.cartCount.innerText = totalCartItems;
    elements.wishlistCount.innerText = state.wishlist.length;
}

function showTemporaryBadgeAnimation(btnEl) {
    const badge = btnEl.querySelector(".badge-count");
    if (!badge) return;
    badge.style.animation = "none";
    setTimeout(() => {
        badge.style.animation = "bounceIn 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)";
    }, 10);
}

// --- Product Details Modal ---
function openProductDetails(productId) {
    const product = PRODUCTS.find(p => p.id === productId);
    if (!product) return;
    
    currentDetailProductId = productId;
    
    elements.modalImage.src = product.image;
    elements.modalImage.alt = product.title;
    elements.modalBadge.innerText = product.badge;
    elements.modalTitle.innerText = product.title;
    elements.modalPrice.innerText = `$${product.price.toFixed(2)}`;
    elements.modalDesc.innerText = product.desc;
    elements.modalQtyNum.innerText = "1";
    
    elements.modalStars.innerHTML = renderStarsHTML(product.rating);
    elements.modalRatingCount.innerText = `(${product.reviews} customer reviews)`;
    
    // Render technical specifications list
    elements.modalSpecs.innerHTML = "";
    for (const [key, value] of Object.entries(product.specs)) {
        const row = document.createElement("div");
        row.className = "spec-row";
        row.innerHTML = `
            <span class="spec-label">${key}</span>
            <span class="spec-val">${value}</span>
        `;
        elements.modalSpecs.appendChild(row);
    }
    
    elements.detailsModalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden"; // Disable background scrolling
    lucide.createIcons();
}

function closeProductDetails() {
    elements.detailsModalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
    currentDetailProductId = null;
}

// --- Cart Drawer Animation ---
function toggleCartDrawer(isOpen) {
    if (isOpen) {
        renderCart();
        elements.cartDrawerBackdrop.classList.add("open");
        document.body.style.overflow = "hidden";
    } else {
        elements.cartDrawerBackdrop.classList.remove("open");
        document.body.style.overflow = "";
    }
}

// --- Apply Coupons ---
function applyPromoCode() {
    const code = elements.couponInput.value.trim().toUpperCase();
    if (!code) return;
    
    if (code === "CHITTI20") {
        state.discountPercent = 20;
        state.appliedPromoCode = "CHITTI20";
        elements.couponStatus.className = "coupon-status success";
        elements.couponStatus.innerText = "Discount code Applied: 20% OFF!";
        renderCart();
    } else {
        elements.couponStatus.className = "coupon-status error";
        elements.couponStatus.innerText = "Invalid cryptographic promo code.";
    }
}

// --- Simulated Checkout ---
function openCheckout() {
    if (state.cart.length === 0) return;
    
    // Reset Checkout Modals
    elements.checkoutFormScreen.style.display = "grid";
    elements.checkoutSuccessScreen.style.display = "none";
    elements.checkoutBillingForm.reset();
    
    // Sync CC visualization values back to placeholders
    elements.ccNameDisplay.innerText = "JOHN DOE";
    elements.ccNumDisplay.innerText = "•••• •••• •••• ••••";
    elements.ccExpiryDisplay.innerText = "MM/YY";
    
    // Ensure Cart drawer is closed
    toggleCartDrawer(false);
    
    // Open Checkout
    elements.checkoutModalBackdrop.classList.add("open");
    document.body.style.overflow = "hidden";
}

function closeCheckout() {
    elements.checkoutModalBackdrop.classList.remove("open");
    document.body.style.overflow = "";
}

function handleCheckoutSubmit(e) {
    e.preventDefault();
    
    const customerName = document.getElementById("shipping-name").value;
    const customerAddress = document.getElementById("shipping-address").value;
    const customerCity = document.getElementById("shipping-city").value;
    const customerZip = document.getElementById("shipping-zip").value;
    
    // Show a loading text or disable button during simulation
    const btn = elements.checkoutBillingForm.querySelector("button[type='submit']");
    const originalText = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `<i data-lucide="loader" class="animate-spin" style="display:inline; animation: spin 1s linear infinite;"></i> Securely authorizing...`;
    lucide.createIcons();
    
    // Inject a quick spin keyframe rules dynamically if not in CSS
    if (!document.getElementById("keyframe-spin")) {
        const style = document.createElement("style");
        style.id = "keyframe-spin";
        style.innerText = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);
    }
    
    setTimeout(() => {
        // Generate random track number
        const trackNo = "CH-" + Math.floor(100000 + Math.random() * 900000);
        
        elements.receiptTrackNum.innerText = trackNo;
        elements.receiptCustomerName.innerText = customerName;
        elements.receiptAddress.innerText = `${customerAddress}, ${customerCity} ${customerZip}`;
        elements.receiptTotalPaid.innerText = elements.checkoutTotal.innerText;
        
        // Transition Screens
        elements.checkoutFormScreen.style.display = "none";
        elements.checkoutSuccessScreen.style.display = "block";
        
        // Reset Cart
        state.cart = [];
        state.discountPercent = 0;
        state.appliedPromoCode = "";
        elements.couponInput.value = "";
        elements.couponStatus.innerText = "";
        elements.couponStatus.className = "coupon-status";
        
        saveCart();
        updateBadges();
        
        btn.disabled = false;
        btn.innerHTML = originalText;
        lucide.createIcons();
    }, 1500);
}

// CC number formatting
function formatCardNumber(e) {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    
    for (let i = 0; i < value.length; i++) {
        if (i > 0 && i % 4 === 0) formatted += ' ';
        formatted += value[i];
    }
    
    e.target.value = formatted;
    elements.ccNumDisplay.innerText = formatted || "•••• •••• •••• ••••";
}

// Expiry formatting
function formatExpiry(e) {
    let value = e.target.value.replace(/\D/g, '');
    let formatted = '';
    
    if (value.length > 2) {
        formatted = value.substring(0, 2) + '/' + value.substring(2, 4);
    } else {
        formatted = value;
    }
    
    e.target.value = formatted;
    elements.ccExpiryDisplay.innerText = formatted || "MM/YY";
}

// Name sync
function formatCardName(e) {
    const val = e.target.value.toUpperCase();
    elements.ccNameDisplay.innerText = val || "JOHN DOE";
}


// --- AI Chatbot Interface ---
function toggleChatWindow() {
    elements.chatWindow.classList.toggle("open");
    elements.chatTrigger.classList.toggle("active");
    
    // Auto focus input when opening
    if (elements.chatWindow.classList.contains("open")) {
        elements.chatUserInput.focus();
    }
}

function handleSendChat() {
    const query = elements.chatUserInput.value.trim();
    if (!query) return;
    
    appendChatMessage(query, "user");
    elements.chatUserInput.value = "";
    
    // Simulate thinking delay
    setTimeout(() => {
        const botResponse = generateBotReply(query);
        appendChatMessage(botResponse, "bot");
    }, 600);
}

function appendChatMessage(text, sender) {
    const msg = document.createElement("div");
    msg.className = `chat-msg ${sender}`;
    msg.innerHTML = `
        <div class="msg-bubble">${formatMarkdown(text)}</div>
    `;
    elements.chatMessages.appendChild(msg);
    elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
}

// Format double asterisks into bold tags in bubble
function formatMarkdown(text) {
    return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
}

function generateBotReply(query) {
    const cleaned = query.toLowerCase();
    
    if (cleaned.includes("promo") || cleaned.includes("discount") || cleaned.includes("coupon") || cleaned.includes("code") || cleaned.includes("offer")) {
        return "You can use code **CHITTI20** on checkout to receive **20% off** your total subtotal! Simply copy it into the promotional box in your cart drawer.";
    }
    if (cleaned.includes("shipping") || cleaned.includes("delivery") || cleaned.includes("ship")) {
        return "We utilize **Orbital Express Delivery**. All orders above **$300** ship completely free. For lower orders, a shipping fee of **$15** applies. Transit time is exactly 2 business days worldwide.";
    }
    if (cleaned.includes("return") || cleaned.includes("refund") || cleaned.includes("replace")) {
        return "Chitti provides a **Lifetime Dynamic Return** policy. If your gadgets do not meet future tech guidelines, you can return them at any time for a full security ledger credit or direct refund. No hassles, ever.";
    }
    if (cleaned.includes("who are you") || cleaned.includes("what is chitti") || cleaned.includes("chitti bot") || cleaned.includes("who is chitti")) {
        return "I am **Chitti**, your AI shopping companion. I help you explore advanced hardware options, process local transaction metrics, and manage security coupons. Ask me anything!";
    }
    if (cleaned.includes("companion") || cleaned.includes("robot") || cleaned.includes("chitti companion")) {
        return "The **Chitti Companion Pro** ($999.00) is our flagship desktop unit. Equipped with a Chitti NPU v2, it features 18 hours of battery, customizable LED emotive displays, and bridges directly with local home hubs. Ideal for programming, automation, and general office assistance.";
    }
    if (cleaned.includes("glass") || cleaned.includes("glasses") || cleaned.includes("glasses pro") || cleaned.includes("augmented")) {
        return "The **Chitti Glass Pro** ($499.00) delivers active micro-holographic interfaces. Extremely light (42g) with a carbon fiber build, it allows hands-free access to your data, smart metrics, and mapping feeds. Runtime is 8 full active hours.";
    }
    if (cleaned.includes("watch") || cleaned.includes("chrono") || cleaned.includes("wearable")) {
        return "Our **Chitti Chrono Wear** ($299.00) utilizes a Grade 5 Titanium bezel, quantum biosensors, and wireless power resonance charging. It tracks advanced vital signals on a holographic panel, keeping your stats updated in real-time.";
    }
    if (cleaned.includes("hub") || cleaned.includes("nexus") || cleaned.includes("home")) {
        return "The **Chitti Nexus Hub** ($199.00) is the offline center for intelligent homes. It syncs with smart devices under a secure, quantum-encrypted protocol so your privacy is never uploaded to external clouds.";
    }
    if (cleaned.includes("earbud") || cleaned.includes("sound") || cleaned.includes("earphone") || cleaned.includes("music")) {
        return "The **Chitti SoundSync Earbuds** ($149.00) use an adaptive neural sensor network to gauge focus, adjusting noise isolation on the fly. Battery runtime is 36 hours when combined with its resonant charge capsule.";
    }
    if (cleaned.includes("contact") || cleaned.includes("support") || cleaned.includes("help") || cleaned.includes("email") || cleaned.includes("phone")) {
        return "For support, you can reach out directly via **support@chitti.io** or trigger questions in our help desk. I can also handle most transaction tracking inquiries if you provide a tracking code!";
    }
    
    return "That's a fascinating request! Our development grid is continually optimizing response indices. Is there anything specific regarding our quantum smart wearables, chatbot guidelines, or shipping protocols I can calculate for you?";
}


// Helper to reset filters
function resetFilters() {
    state.searchQuery = "";
    elements.searchInput.value = "";
    state.activeCategory = "all";
    elements.categoryTabs.querySelectorAll(".tab-btn").forEach(btn => {
        if (btn.getAttribute("data-category") === "all") {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });
    renderCatalog();
}

// --- Event Listeners Mapping ---
function attachEventListeners() {
    // Header Scroll Styling
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            elements.header.classList.add("scrolled");
        } else {
            elements.header.classList.remove("scrolled");
        }
    });
    
    // Logo redirect (Simulate click)
    elements.logoHome.addEventListener("click", () => {
        resetFilters();
        window.location.hash = "#hero";
    });

    // Nav links click filter reset
    document.querySelectorAll("#nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            const href = link.getAttribute("href");
            if (href === "#hero" || href === "#catalog") {
                resetFilters();
            }
        });
    });
    
    // Search filter
    elements.searchInput.addEventListener("input", (e) => {
        state.searchQuery = e.target.value;
        renderCatalog();
    });
    
    // Tab filtering
    elements.categoryTabs.addEventListener("click", (e) => {
        if (e.target.classList.contains("tab-btn")) {
            // Remove active
            elements.categoryTabs.querySelectorAll(".tab-btn").forEach(btn => btn.classList.remove("active"));
            
            // Add active
            e.target.classList.add("active");
            state.activeCategory = e.target.getAttribute("data-category");
            renderCatalog();
        }
    });
    
    // Sorting option
    elements.sortSelect.addEventListener("change", (e) => {
        state.sortBy = e.target.value;
        renderCatalog();
    });
    
    // Wishlist Button Open (toggles products list search)
    elements.wishlistBtn.addEventListener("click", () => {
        elements.searchInput.value = "Chitti";
        state.searchQuery = "Chitti";
        // Or simply filters products that are wished
        const wishedProds = PRODUCTS.filter(p => state.wishlist.includes(p.id));
        if (wishedProds.length === 0) {
            alert("Your wishlist is currently empty. Click the heart icon on any technology card to save items.");
            return;
        }
        elements.productGrid.innerHTML = "";
        
        wishedProds.forEach(product => {
            const card = document.createElement("div");
            card.className = "product-card glassmorphism";
            card.setAttribute("data-product-id", product.id);
            card.innerHTML = `
                <div class="card-image-wrapper">
                    <img src="${product.image}" alt="${product.title}">
                    <div class="card-badges">
                        <span class="badge">${product.badge}</span>
                    </div>
                    <button class="wishlist-toggle active">
                        <i data-lucide="heart" style="fill: currentColor;"></i>
                    </button>
                </div>
                <div class="card-info">
                    <div class="card-category">${product.category.replace('-', ' ')}</div>
                    <h3 class="card-title">${product.title}</h3>
                    <div class="card-rating">
                        <span class="stars">${renderStarsHTML(product.rating)}</span>
                        <span class="rating-count">(${product.reviews} reviews)</span>
                    </div>
                    <div class="card-footer">
                        <span class="card-price">$${product.price.toFixed(2)}</span>
                        <button class="add-cart-btn" aria-label="Add to cart">
                            <i data-lucide="plus"></i>
                        </button>
                    </div>
                </div>
            `;
            card.querySelector(".card-image-wrapper img").addEventListener("click", () => openProductDetails(product.id));
            card.querySelector(".card-title").addEventListener("click", () => openProductDetails(product.id));
            card.querySelector(".wishlist-toggle").addEventListener("click", (e) => {
                e.stopPropagation();
                toggleWishlist(product.id);
                // Trigger reload wishlist view
                elements.wishlistBtn.click();
            });
            card.querySelector(".add-cart-btn").addEventListener("click", (e) => {
                e.stopPropagation();
                addToCart(product.id, 1);
            });
            elements.productGrid.appendChild(card);
        });
        lucide.createIcons();
    });
    
    // Theme switching logic
    elements.themeToggle.addEventListener("click", () => {
        state.theme = state.theme === "dark" ? "light" : "dark";
        document.documentElement.setAttribute("data-theme", state.theme);
        localStorage.setItem("chitti_theme", state.theme);
        updateThemeUI();
    });
    
    // Cart open/close
    elements.cartBtn.addEventListener("click", () => toggleCartDrawer(true));
    elements.closeCartDrawerBtn.addEventListener("click", () => toggleCartDrawer(false));
    elements.cartDrawerBackdrop.addEventListener("click", (e) => {
        if (e.target === elements.cartDrawerBackdrop) toggleCartDrawer(false);
    });
    
    // Promo/Coupon handler
    elements.applyCouponBtn.addEventListener("click", applyPromoCode);
    elements.couponInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") applyPromoCode();
    });
    
    // Details Modal Qty triggers
    elements.modalQtyMinus.addEventListener("click", () => {
        let val = parseInt(elements.modalQtyNum.innerText);
        if (val > 1) elements.modalQtyNum.innerText = val - 1;
    });
    
    elements.modalQtyPlus.addEventListener("click", () => {
        let val = parseInt(elements.modalQtyNum.innerText);
        elements.modalQtyNum.innerText = val + 1;
    });
    
    elements.modalAddCartBtn.addEventListener("click", () => {
        if (currentDetailProductId) {
            const qty = parseInt(elements.modalQtyNum.innerText);
            addToCart(currentDetailProductId, qty);
            closeProductDetails();
            toggleCartDrawer(true);
        }
    });
    
    // Close Details modal
    elements.closeDetailsModalBtn.addEventListener("click", closeProductDetails);
    elements.detailsModalBackdrop.addEventListener("click", (e) => {
        if (e.target === elements.detailsModalBackdrop) closeProductDetails();
    });
    
    // Checkout trigger buttons
    elements.proceedCheckoutBtn.addEventListener("click", openCheckout);
    elements.closeCheckoutModalBtn.addEventListener("click", closeCheckout);
    elements.checkoutModalBackdrop.addEventListener("click", (e) => {
        if (e.target === elements.checkoutModalBackdrop) closeCheckout();
    });
    
    // Live billing card updates
    elements.cardNameInput.addEventListener("input", formatCardName);
    elements.cardNumberInput.addEventListener("input", formatCardNumber);
    elements.cardExpiryInput.addEventListener("input", formatExpiry);
    
    // Checkout form submit
    elements.checkoutBillingForm.addEventListener("submit", handleCheckoutSubmit);
    elements.successDismissBtn.addEventListener("click", closeCheckout);
    
    // Chatbot window triggers
    elements.chatTrigger.addEventListener("click", toggleChatWindow);
    
    elements.chatUserInput.addEventListener("keydown", (e) => {
        if (e.key === "Enter") handleSendChat();
    });
    
    elements.sendChatBtn.addEventListener("click", handleSendChat);
    
    // Quick Chat reply buttons
    elements.chatWindow.querySelectorAll(".quick-reply-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const query = btn.getAttribute("data-query");
            elements.chatUserInput.value = query;
            handleSendChat();
        });
    });
    
    // Mobile navigation toggler
    elements.mobileMenuBtn.addEventListener("click", () => {
        const isOpen = elements.navLinks.style.display === "flex";
        if (isOpen) {
            elements.navLinks.style.display = "";
        } else {
            elements.navLinks.style.display = "flex";
            elements.navLinks.style.flexDirection = "column";
            elements.navLinks.style.position = "absolute";
            elements.navLinks.style.top = "80px";
            elements.navLinks.style.left = "0";
            elements.navLinks.style.width = "100%";
            elements.navLinks.style.background = "var(--bg-glass)";
            elements.navLinks.style.backdropFilter = "blur(20px)";
            elements.navLinks.style.padding = "24px";
            elements.navLinks.style.borderBottom = "1px solid var(--border-glass)";
            elements.navLinks.style.zIndex = "99";
        }
    });

    // Support links trigger chatbot
    document.querySelectorAll(".bot-chat-trigger").forEach(link => {
        link.addEventListener("click", (e) => {
            e.preventDefault();
            const question = link.getAttribute("data-question");
            
            // Open chat window if not already open
            if (!elements.chatWindow.classList.contains("open")) {
                toggleChatWindow();
            }
            
            elements.chatUserInput.value = question;
            handleSendChat();
        });
    });
    
    // Footer categories quick filters
    document.querySelectorAll(".footer-links-col ul a[data-filter]").forEach(link => {
        link.addEventListener("click", (e) => {
            const filter = link.getAttribute("data-filter");
            const tab = elements.categoryTabs.querySelector(`[data-category="${filter}"]`);
            if (tab) {
                tab.click();
            }
        });
    });
}

function updateThemeUI() {
    if (state.theme === "dark") {
        elements.themeIconLight.style.display = "none";
        elements.themeIconDark.style.display = "inline";
    } else {
        elements.themeIconLight.style.display = "inline";
        elements.themeIconDark.style.display = "none";
    }
}

// --- Execute Start ---
document.addEventListener("DOMContentLoaded", init);
window.onload = function() {
    // If DOMContentLoaded fired earlier, secure initial load triggers
    if (!elements.productGrid.children.length) {
        init();
    }
};
