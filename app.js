"use strict";

// ========== CONFIG ==========
const USD_TO_LBP = 90000;
const WHATSAPP_NUMBER = "96181351043";
const AUTO_REFRESH_AFTER_ORDER_MS = 5000;
const DEFAULT_IMG = "images/sha.webp";

function safeImg(url) {
    if (!url || typeof url !== "string" || !url.trim()) return DEFAULT_IMG;
    return url.trim();
}

function moneyUSD(n) { return `$${Number(n).toFixed(2)}`; }
function moneyLBP(n) { return `${Math.round(Number(n)).toLocaleString("en-US")} LBP`; }
function usdToLbp(usd) { return Number(usd) * USD_TO_LBP; }
function lbpToUsd(lbp) { return +(Number(lbp) / USD_TO_LBP).toFixed(2); }

function cleanUserText(input, maxLen) {
    if (!input || typeof input !== "string") return "";
    let s = input.trim();
    s = s.replace(/[\u0000-\u001F\u007F-\u009F]/g, "");
    s = s.replace(/[^\u0600-\u06FF\u0750-\u077F\u08A0-\u08FF\uFB50-\uFDFF\uFE70-\uFEFFa-zA-Z0-9\s\u0621-\u064A\u0660-\u0669\u06F0-\u06F9.,\-_()#@\/\u061F\u061B\u0610-\u061A]/g, "");
    s = s.replace(/\s+/g, " ").trim();
    return s.slice(0, maxLen);
}

function normalizeText(s) {
    if (!s || typeof s !== "string") return "";
    return s.trim().toLowerCase().replace(/\s+/g, " ");
}

// ========== DATA ==========
const data = {
    offers: [
        { id: "offer1", name: "عرض 1", desc: "عدّل العروض حسب منيو العروض.", priceUSD: 6.99, img: DEFAULT_IMG },
        { id: "offer2", name: "عرض 2", desc: "عدّل العروض حسب منيو العروض.", priceUSD: 9.99, img: DEFAULT_IMG },
        { id: "offer3", name: "عرض 3", desc: "عدّل العروض حسب منيو العروض.", priceUSD: 8.50, img: DEFAULT_IMG }
    ],
    meals: [
        { id: "meal1", name: "شاورما دجاج عربي", desc: "", priceUSD: lbpToUsd(700000), img: DEFAULT_IMG },
        { id: "meal2", name: "شاورما فلت", desc: "", priceUSD: lbpToUsd(700000), img: DEFAULT_IMG },
        { id: "meal3", name: "وجبة كرسبي", desc: "", priceUSD: lbpToUsd(700000), img: DEFAULT_IMG },
        { id: "meal4", name: "فروج بروستد", desc: "", priceUSD: lbpToUsd(1000000), img: DEFAULT_IMG },
        { id: "meal5", name: "نصف فروج بروستد", desc: "", priceUSD: lbpToUsd(550000), img: DEFAULT_IMG },
        { id: "meal6", name: "وجبة اسكالوب", desc: "", priceUSD: lbpToUsd(700000), img: DEFAULT_IMG },
        { id: "meal7", name: "بوكس بطاطا فلين", desc: "", priceUSD: lbpToUsd(300000), img: DEFAULT_IMG },
        { id: "meal8", name: "سلة بطاطا", desc: "", priceUSD: lbpToUsd(200000), img: DEFAULT_IMG },
        { id: "meal9", name: "كيلو شاورما فلت", desc: "", priceUSD: lbpToUsd(2000000), img: DEFAULT_IMG },
        { id: "meal10", name: "نص كيلو شاورما فلت", desc: "", priceUSD: lbpToUsd(1000000), img: DEFAULT_IMG },
        { id: "meal11", name: "علبة موزاريلا ستيك", desc: "", priceUSD: lbpToUsd(250000), img: DEFAULT_IMG },
        { id: "meal12", name: "مكس بوكس", desc: "", priceUSD: lbpToUsd(1000000), img: DEFAULT_IMG },
        { id: "meal13", name: "بوكس السعادة", desc: "", priceUSD: lbpToUsd(2000000), img: DEFAULT_IMG },
        { id: "meal14", name: "جوانح (سادة، باربيكيو، بافلو)", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG }
    ],
    sandwiches: [
        { id: "sand1", name: "شاورما دجاج كبير", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG },
        { id: "sand2", name: "شاورما دجاج وسط", desc: "", priceUSD: lbpToUsd(300000), img: DEFAULT_IMG },
        { id: "sand3", name: "شاورما الأمير", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand4", name: "شاورما دجاج إكسترا", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand5", name: "شاورما تركي", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand6", name: "كريسبي", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG },
        { id: "sand7", name: "طاووق", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG },
        { id: "sand8", name: "طاووق الأمير", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand9", name: "اسكالوب", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG },
        { id: "sand10", name: "فاهيتا", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand11", name: "فرانسبسكو", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand12", name: "مكسيكانا", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "sand13", name: "بطاطا", desc: "", priceUSD: lbpToUsd(200000), img: DEFAULT_IMG },
        { id: "sand14", name: "سجق", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG }
    ],
    burgers: [
        { id: "burg1", name: "همبرغر", desc: "", priceUSD: lbpToUsd(350000), img: DEFAULT_IMG },
        { id: "burg2", name: "تشيز برغر", desc: "", priceUSD: lbpToUsd(370000), img: DEFAULT_IMG },
        { id: "burg3", name: "زنجر برغر", desc: "", priceUSD: lbpToUsd(400000), img: DEFAULT_IMG },
        { id: "burg4", name: "برغر الأمير", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG }
    ],
    rice: [
        { id: "rice1", name: "صحن رز", desc: "", priceUSD: lbpToUsd(250000), img: DEFAULT_IMG },
        { id: "rice2", name: "شاورما دجاج على رز", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "rice3", name: "طاووق على رز", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG },
        { id: "rice4", name: "كرسبي على رز", desc: "", priceUSD: lbpToUsd(500000), img: DEFAULT_IMG }
    ],
    drinks: [
        { id: "drink1", name: "بيبسي", desc: "علبة.", priceUSD: 1.00, img: DEFAULT_IMG },
        { id: "drink2", name: "مياه", desc: "مياه معدنية.", priceUSD: 0.50, img: DEFAULT_IMG },
        { id: "drink3", name: "عصير", desc: "حسب الموجود.", priceUSD: 1.50, img: DEFAULT_IMG }
    ]
};

// ========== CART ==========
const cart = new Map();

// ========== DOM Elements ==========
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const offersGrid = document.getElementById("offersGrid");
const mealsGrid = document.getElementById("mealsGrid");
const sandwichesGrid = document.getElementById("sandwichesGrid");
const burgersGrid = document.getElementById("burgersGrid");
const riceGrid = document.getElementById("riceGrid");
const drinksGrid = document.getElementById("drinksGrid");

const openCartBtn = document.getElementById("openCartBtn");
const openCartBtn2 = document.getElementById("openCartBtn2");
const floatingCartBtn = document.getElementById("floatingCartBtn");
const closeCartBtn = document.getElementById("closeCartBtn");
const clearCartBtn = document.getElementById("clearCartBtn");

const cartDrawer = document.getElementById("cartDrawer");
const overlay = document.getElementById("overlay");
const cartCountEl = document.getElementById("cartCount");
const floatingCartCountEl = document.getElementById("floatingCartCount");
const cartItemsEl = document.getElementById("cartItems");
const totalUSDEl = document.getElementById("totalUSD");
const totalLBPEl = document.getElementById("totalLBP");

const customerNameEl = document.getElementById("customerName");
const customerAddressEl = document.getElementById("customerAddress");
const customerFloorEl = document.getElementById("customerFloor");
const orderNoteEl = document.getElementById("orderNote");
const sendWhatsAppBtn = document.getElementById("sendWhatsAppBtn");

const toast = document.getElementById("toast");
const searchInput = document.getElementById("searchInput");
const clearSearchBtn = document.getElementById("clearSearchBtn");
const searchHint = document.getElementById("searchHint");
const searchCountEl = document.getElementById("searchCount");
const searchResultsEl = document.getElementById("searchResults");

const imgModal = document.getElementById("imgModal");
const imgModalPic = document.getElementById("imgModalPic");
const imgModalCaption = document.getElementById("imgModalCaption");

const rateText = document.getElementById("rateText");
const rateStat = document.getElementById("rateStat");
if (rateText) rateText.textContent = `1$ = ${USD_TO_LBP.toLocaleString("en-US")} LBP`;
if (rateStat) rateStat.textContent = USD_TO_LBP.toLocaleString("en-US");

// ========== UI Helpers ==========
let toastTimeout = null;

function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    if (toastTimeout) clearTimeout(toastTimeout);
    toastTimeout = setTimeout(() => {
        if (toast) toast.hidden = true;
    }, 1600);
}

function totalCartCount() {
    let total = 0;
    for (const { qty } of cart.values()) total += qty;
    return total;
}

function updateCartBadges() {
    const count = totalCartCount();
    if (cartCountEl) cartCountEl.textContent = String(count);
    if (floatingCartCountEl) floatingCartCountEl.textContent = String(count);
}

function calcTotalUSD() {
    let total = 0;
    for (const { item, qty } of cart.values()) total += item.priceUSD * qty;
    return total;
}

// ========== Cart Functions ==========
function addToCart(item, category, qty = 1) {
    const existing = cart.get(item.id);
    if (existing) {
        existing.qty += qty;
    } else {
        cart.set(item.id, { item, qty: Math.max(1, qty), category });
    }
    renderCart();
    updateCartBadges();
    rerenderAllProducts(getCurrentSearchTerm());
}

function setQty(id, qty) {
    const entry = cart.get(id);
    if (!entry) return;
    const newQty = Math.max(0, Math.min(99, qty));
    if (newQty === 0) {
        cart.delete(id);
    } else {
        entry.qty = newQty;
    }
    renderCart();
    updateCartBadges();
    rerenderAllProducts(getCurrentSearchTerm());
}

function removeFromCart(id) {
    if (!cart.has(id)) return;
    cart.delete(id);
    renderCart();
    updateCartBadges();
    rerenderAllProducts(getCurrentSearchTerm());
}

function clearCart() {
    if (cart.size === 0) return;
    if (confirm("هل أنت متأكد من تفريغ السلة؟")) {
        cart.clear();
        renderCart();
        updateCartBadges();
        rerenderAllProducts(getCurrentSearchTerm());
        showToast("تم تفريغ السلة.");
    }
}

// ========== DOM Builders ==========
function createElement(tag, attrs = {}, children = []) {
    const el = document.createElement(tag);
    Object.entries(attrs).forEach(([key, value]) => {
        if (key === "className") {
            el.className = value;
        } else if (key === "textContent") {
            el.textContent = value;
        } else if (key.startsWith("data-")) {
            el.setAttribute(key, String(value));
        } else if (key === "src" || key === "alt" || key === "placeholder" || key === "type" || key === "id" || key === "href" || key === "target" || key === "rel" || key === "inputmode" || key === "pattern") {
            el.setAttribute(key, value);
        } else if (key === "hidden") {
            if (value === true) el.hidden = true;
        } else {
            el.setAttribute(key, value);
        }
    });
    children.forEach(child => {
        if (child == null) return;
        el.appendChild(typeof child === "string" ? document.createTextNode(child) : child);
    });
    return el;
}

function createProductCard(item, categoryLabel) {
    const inCart = cart.has(item.id);
    const lbp = usdToLbp(item.priceUSD);

    const card = createElement("article", { className: "card", "data-product-id": item.id });

    const media = createElement("div", { className: "card__media" });
    const img = createElement("img", {
        src: safeImg(item.img),
        alt: item.name,
        loading: "lazy",
        decoding: "async",
        "data-zoom-img": safeImg(item.img),
        "data-zoom-title": item.name
    });
    media.appendChild(img);

    const body = createElement("div", { className: "card__body" });
    body.appendChild(createElement("h3", { className: "card__title", textContent: item.name }));
    body.appendChild(createElement("p", { className: "card__desc", textContent: item.desc || "" }));

    const row = createElement("div", { className: "card__row" });
    const prices = createElement("div", { className: "prices" }, [
        createElement("span", { className: "price-usd", textContent: moneyUSD(item.priceUSD) }),
        createElement("span", { className: "price-lbp", textContent: moneyLBP(lbp) })
    ]);

    const actions = createElement("div", { className: "actions" });
    const addBtn = createElement("button", {
        className: "action-btn action-btn--add",
        type: "button",
        "data-add-product": item.id,
        "data-category": categoryLabel,
        textContent: "إضافة"
    });
    actions.appendChild(addBtn);

    if (inCart) {
        const remBtn = createElement("button", {
            className: "action-btn action-btn--remove",
            type: "button",
            "data-remove-product": item.id,
            textContent: "حذف"
        });
        actions.appendChild(remBtn);
    }

    row.appendChild(prices);
    row.appendChild(actions);
    body.appendChild(row);
    card.appendChild(media);
    card.appendChild(body);

    return card;
}

function renderCategory(gridEl, items, categoryLabel, searchTerm) {
    if (!gridEl) return 0;
    const query = normalizeText(searchTerm);
    const filtered = query
        ? items.filter(it => normalizeText(it.name + " " + (it.desc || "")).includes(query))
        : items;

    while (gridEl.firstChild) gridEl.removeChild(gridEl.firstChild);

    const fragment = document.createDocumentFragment();
    for (const item of filtered) {
        fragment.appendChild(createProductCard(item, categoryLabel));
    }
    gridEl.appendChild(fragment);
    return filtered.length;
}

// ========== Cart Render ==========
function renderCart() {
    if (!cartItemsEl) return;
    while (cartItemsEl.firstChild) cartItemsEl.removeChild(cartItemsEl.firstChild);

    if (cart.size === 0) {
        cartItemsEl.appendChild(createElement("div", {
            className: "cart-empty",
            textContent: "السلة فاضية. روح على أي قسم واضغط \"إضافة\"."
        }));
        if (totalUSDEl) totalUSDEl.textContent = moneyUSD(0);
        if (totalLBPEl) totalLBPEl.textContent = moneyLBP(0);
        return;
    }

    const fragment = document.createDocumentFragment();
    for (const { item, qty, category } of cart.values()) {
        const subUSD = item.priceUSD * qty;
        const subLBP = usdToLbp(subUSD);

        const row = createElement("div", { className: "cart-item" });

        const thumb = createElement("img", {
            className: "cart-thumb",
            src: safeImg(item.img),
            alt: item.name,
            decoding: "async",
            "data-zoom-img": safeImg(item.img),
            "data-zoom-title": item.name
        });

        const info = createElement("div");
        info.appendChild(createElement("h4", { textContent: item.name }));

        const muted = createElement("div", { className: "muted" });
        muted.appendChild(createElement("span", { textContent: `القسم: ${category}` }));
        muted.appendChild(createElement("br"));
        muted.appendChild(createElement("span", { textContent: `سعر الوحدة: ${moneyUSD(item.priceUSD)} (${moneyLBP(usdToLbp(item.priceUSD))})` }));
        muted.appendChild(createElement("br"));
        muted.appendChild(createElement("span", { textContent: `المجموع: ${moneyUSD(subUSD)} (${moneyLBP(subLBP)})` }));
        info.appendChild(muted);

        const removeBtn = createElement("button", {
            className: "remove",
            type: "button",
            "data-remove": item.id,
            textContent: "حذف من السلة"
        });
        info.appendChild(removeBtn);

        const qtyBox = createElement("div", { className: "qty" });
        qtyBox.appendChild(createElement("button", { type: "button", "data-dec": item.id, textContent: "-" }));
        const qtyInput = createElement("input", {
            value: String(qty),
            inputmode: "numeric",
            pattern: "[0-9]*",
            "data-qty": item.id
        });
        qtyBox.appendChild(qtyInput);
        qtyBox.appendChild(createElement("button", { type: "button", "data-inc": item.id, textContent: "+" }));

        row.appendChild(thumb);
        row.appendChild(info);
        row.appendChild(qtyBox);
        fragment.appendChild(row);
    }
    cartItemsEl.appendChild(fragment);

    const totalUSD = calcTotalUSD();
    if (totalUSDEl) totalUSDEl.textContent = moneyUSD(totalUSD);
    if (totalLBPEl) totalLBPEl.textContent = moneyLBP(usdToLbp(totalUSD));
}

// ========== Event Delegation for Cart ==========
if (cartItemsEl) {
    cartItemsEl.addEventListener("click", (e) => {
        const zoomImg = e.target.closest("[data-zoom-img]");
        if (zoomImg) {
            openImageModal(zoomImg.getAttribute("data-zoom-img"), zoomImg.getAttribute("data-zoom-title"));
            return;
        }
        const inc = e.target.closest("[data-inc]");
        if (inc) {
            const id = inc.getAttribute("data-inc");
            const entry = cart.get(id);
            if (entry) setQty(id, entry.qty + 1);
            return;
        }
        const dec = e.target.closest("[data-dec]");
        if (dec) {
            const id = dec.getAttribute("data-dec");
            const entry = cart.get(id);
            if (entry) setQty(id, entry.qty - 1);
            return;
        }
        const rem = e.target.closest("[data-remove]");
        if (rem) {
            removeFromCart(rem.getAttribute("data-remove"));
            showToast("تم حذف الصنف من السلة.");
        }
    });

    cartItemsEl.addEventListener("input", (e) => {
        const input = e.target.closest("[data-qty]");
        if (!input) return;
        const id = input.getAttribute("data-qty");
        const qty = parseInt(input.value, 10);
        if (!isNaN(qty)) setQty(id, qty);
    });
}

if (clearCartBtn) {
    clearCartBtn.addEventListener("click", clearCart);
}

// ========== WhatsApp Order ==========
function buildWhatsAppMessage() {
    const name = cleanUserText(customerNameEl?.value, 60);
    const address = cleanUserText(customerAddressEl?.value, 120);
    const floor = cleanUserText(customerFloorEl?.value, 30);
    const note = cleanUserText(orderNoteEl?.value, 300);

    const lines = [];
    lines.push("طلب جديد - مطعم الأمير");
    lines.push("");
    lines.push("معلومات الزبون:");
    lines.push(`- الاسم: ${name || "غير مدخل"}`);
    lines.push(`- العنوان: ${address || "غير مدخل"}`);
    lines.push(`- الطابق: ${floor || "غير مدخل"}`);
    lines.push("");
    lines.push(`سعر الصرف: 1$ = ${USD_TO_LBP.toLocaleString("en-US")} LBP`);
    lines.push("");

    for (const { item, qty, category } of cart.values()) {
        const subUSD = item.priceUSD * qty;
        const subLBP = usdToLbp(subUSD);
        lines.push(`- ${item.name} (${category}) × ${qty} = ${moneyUSD(subUSD)} (${moneyLBP(subLBP)})`);
    }

    const totalUSD = calcTotalUSD();
    lines.push("");
    lines.push(`الإجمالي: ${moneyUSD(totalUSD)} (${moneyLBP(usdToLbp(totalUSD))})`);

    if (note) {
        lines.push("");
        lines.push(`ملاحظة: ${note}`);
    }
    return lines.join("\n");
}

if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener("click", () => {
        if (cart.size === 0) {
            showToast("السلة فاضية. أضف أصناف قبل الإرسال.");
            return;
        }
        const name = cleanUserText(customerNameEl?.value, 60);
        const address = cleanUserText(customerAddressEl?.value, 120);
        const floor = cleanUserText(customerFloorEl?.value, 30);
        if (!name || !address || !floor) {
            showToast("عبّي الاسم والعنوان والطابق قبل إرسال الطلب.");
            return;
        }
        const msg = buildWhatsAppMessage();
        const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(msg)}`;
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("تم فتح واتساب. شكرا لطلبك.");
        setTimeout(() => {
            location.reload();
        }, AUTO_REFRESH_AFTER_ORDER_MS);
    });
}

// ========== Drawer ==========
function openCart() {
    if (overlay) overlay.hidden = false;
    if (cartDrawer) {
        cartDrawer.classList.add("is-open");
        cartDrawer.setAttribute("aria-hidden", "false");
    }
    document.body.style.overflow = "hidden";
}

function closeCart() {
    if (overlay) overlay.hidden = true;
    if (cartDrawer) {
        cartDrawer.classList.remove("is-open");
        cartDrawer.setAttribute("aria-hidden", "true");
    }
    document.body.style.overflow = "";
}

if (openCartBtn) openCartBtn.addEventListener("click", openCart);
if (openCartBtn2) openCartBtn2.addEventListener("click", openCart);
if (floatingCartBtn) floatingCartBtn.addEventListener("click", openCart);
if (closeCartBtn) closeCartBtn.addEventListener("click", closeCart);
if (overlay) overlay.addEventListener("click", closeCart);

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeCart();
        closeImageModal();
        closeSearchResults();
    }
});

// ========== Image Modal ==========
function openImageModal(url, title) {
    if (!imgModal || !imgModalPic || !imgModalCaption) return;
    imgModalPic.src = url || DEFAULT_IMG;
    imgModalPic.alt = title || "صورة مكبرة";
    imgModalCaption.textContent = title || "";
    imgModal.hidden = false;
    document.body.style.overflow = "hidden";
}

function closeImageModal() {
    if (!imgModal || imgModal.hidden) return;
    imgModal.hidden = true;
    if (imgModalPic) imgModalPic.src = "";
    if (imgModalCaption) imgModalCaption.textContent = "";
    document.body.style.overflow = "";
}

if (imgModal) {
    imgModal.addEventListener("click", (e) => {
        if (e.target.closest("[data-close]")) closeImageModal();
    });
}

// ========== Search ==========
function closeSearchResults() {
    if (searchResultsEl) {
        searchResultsEl.hidden = true;
        while (searchResultsEl.firstChild) searchResultsEl.removeChild(searchResultsEl.firstChild);
    }
}

function getCurrentSearchTerm() {
    return searchInput?.value || "";
}

let highlightTimeout = null;

function highlightCard(cardEl) {
    if (!cardEl) return;
    cardEl.classList.add("product-highlight");
    if (highlightTimeout) clearTimeout(highlightTimeout);
    highlightTimeout = setTimeout(() => {
        cardEl.classList.remove("product-highlight");
    }, 1200);
}

function jumpToProduct(productId) {
    const target = document.querySelector(`[data-product-id="${productId}"]`);
    if (!target) {
        showToast("ما قدرنا نلاقي الصنف داخل الصفحة.");
        return;
    }
    target.scrollIntoView({ behavior: "smooth", block: "center" });
    highlightCard(target);
}

function allProductsFlat() {
    const merged = [];
    const pushCat = (arr, cat) => arr.forEach(it => merged.push({ ...it, category: cat }));
    pushCat(data.offers, "العروضات");
    pushCat(data.meals, "الوجبات");
    pushCat(data.sandwiches, "سندويشات");
    pushCat(data.burgers, "برغر");
    pushCat(data.rice, "الرز");
    pushCat(data.drinks, "مشروبات");
    return merged;
}

function renderSearchResults(query) {
    if (!searchResultsEl) return;
    const normalizedQuery = normalizeText(query);
    if (!normalizedQuery) {
        closeSearchResults();
        return;
    }
    const list = allProductsFlat()
        .filter(it => normalizeText(it.name + " " + (it.desc || "")).includes(normalizedQuery))
        .slice(0, 12);

    while (searchResultsEl.firstChild) searchResultsEl.removeChild(searchResultsEl.firstChild);
    searchResultsEl.hidden = false;

    const head = createElement("div", { className: "search-results__head" }, [
        createElement("div", { textContent: "نتائج البحث" }),
        createElement("div", { className: "muted", textContent: String(list.length) })
    ]);
    searchResultsEl.appendChild(head);

    if (list.length === 0) {
        searchResultsEl.appendChild(createElement("div", { className: "search-empty", textContent: "ما في نتائج لهيدا البحث." }));
        return;
    }

    const itemsWrap = createElement("div", { className: "search-results__items" });
    const fragment = document.createDocumentFragment();
    for (const it of list) {
        const lbp = usdToLbp(it.priceUSD);
        const row = createElement("div", { className: "search-item", "data-jump": it.id });
        const img = createElement("img", {
            className: "search-item__img",
            src: safeImg(it.img),
            alt: it.name,
            decoding: "async"
        });
        const mid = createElement("div");
        mid.appendChild(createElement("p", { className: "search-item__title", textContent: it.name }));
        mid.appendChild(createElement("p", {
            className: "search-item__meta",
            textContent: `القسم: ${it.category}\n${moneyUSD(it.priceUSD)} | ${moneyLBP(lbp)}`
        }));
        const btn = createElement("button", {
            className: "search-item__btn",
            type: "button",
            "data-jump-btn": it.id,
            textContent: "روح على الصنف"
        });
        row.appendChild(img);
        row.appendChild(mid);
        row.appendChild(btn);
        fragment.appendChild(row);
    }
    itemsWrap.appendChild(fragment);
    searchResultsEl.appendChild(itemsWrap);

    searchResultsEl.onclick = (e) => {
        const btn = e.target.closest("[data-jump-btn]");
        const rowItem = e.target.closest("[data-jump]");
        const id = btn?.getAttribute("data-jump-btn") || rowItem?.getAttribute("data-jump");
        if (!id) return;
        if (searchInput) searchInput.value = "";
        applySearch();
        jumpToProduct(id);
    };
}

function rerenderAllProducts(searchTerm) {
    renderCategory(offersGrid, data.offers, "العروضات", searchTerm);
    renderCategory(mealsGrid, data.meals, "الوجبات", searchTerm);
    renderCategory(sandwichesGrid, data.sandwiches, "سندويشات", searchTerm);
    renderCategory(burgersGrid, data.burgers, "برغر", searchTerm);
    renderCategory(riceGrid, data.rice, "الرز", searchTerm);
    renderCategory(drinksGrid, data.drinks, "مشروبات", searchTerm);
}

function applySearch() {
    const q = (searchInput?.value || "").trim();
    if (clearSearchBtn) clearSearchBtn.hidden = q.length === 0;
    rerenderAllProducts(q);
    const totalCount = [
        ...data.offers,
        ...data.meals,
        ...data.sandwiches,
        ...data.burgers,
        ...data.rice,
        ...data.drinks
    ].filter(it => !q || normalizeText(it.name + " " + (it.desc || "")).includes(normalizeText(q))).length;
    if (searchHint && searchCountEl) {
        if (q) {
            searchHint.hidden = false;
            searchCountEl.textContent = String(totalCount);
        } else {
            searchHint.hidden = true;
        }
    }
    renderSearchResults(q);
}

if (searchInput) searchInput.addEventListener("input", applySearch);
if (clearSearchBtn) {
    clearSearchBtn.addEventListener("click", () => {
        if (searchInput) searchInput.value = "";
        applySearch();
        searchInput?.focus();
    });
}

document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) closeSearchResults();
});

// ========== Grid Event Delegation ==========
function attachGridHandlers(gridEl, items, categoryLabel) {
    if (!gridEl) return;
    gridEl.addEventListener("click", (e) => {
        const zoomImg = e.target.closest("[data-zoom-img]");
        if (zoomImg) {
            openImageModal(zoomImg.getAttribute("data-zoom-img"), zoomImg.getAttribute("data-zoom-title"));
            return;
        }
        const addBtn = e.target.closest("[data-add-product]");
        if (addBtn) {
            const id = addBtn.getAttribute("data-add-product");
            const item = items.find(x => x.id === id);
            if (item) {
                addToCart(item, categoryLabel, 1);
                openCart();
                showToast("تمت الإضافة للسلة.");
            }
            return;
        }
        const remBtn = e.target.closest("[data-remove-product]");
        if (remBtn) {
            removeFromCart(remBtn.getAttribute("data-remove-product"));
            showToast("تم حذف الصنف.");
        }
    });
}

attachGridHandlers(offersGrid, data.offers, "العروضات");
attachGridHandlers(mealsGrid, data.meals, "الوجبات");
attachGridHandlers(sandwichesGrid, data.sandwiches, "سندويشات");
attachGridHandlers(burgersGrid, data.burgers, "برغر");
attachGridHandlers(riceGrid, data.rice, "الرز");
attachGridHandlers(drinksGrid, data.drinks, "مشروبات");

// ========== INIT ==========
rerenderAllProducts("");
renderCart();
updateCartBadges();
applySearch();