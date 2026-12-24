
/* =====================================================
   KITOBXON — ASOSIY SAYT + ADMIN PANEL
   Mavjud dizaynga moslashtirilgan versiya
===================================================== */

const TELEGRAM = "https://t.me/Abdumahmudov_70";

const ADMIN_PASSWORD = "KITOBXON2026";

const CART_KEY = "kitobxon-cart";
const BOOKS_KEY = "kitobxon-books-v1";
const ORDERS_KEY = "kitobxon-orders-v1";

/* =====================================================
   1. KITOBLAR
===================================================== */

const books = [
  {
    id: 1,
    title: "O‘tkan kunlar",
    author: "Abdulla Qodiriy",
    price: 45000,
    image: "images/otkan-kunlar.png"
  },
  {
    id: 2,
    title: "Mehrobdan chayon",
    author: "Abdulla Qodiriy",
    price: 42000,
    image: "images/mehrobdan-chayon.png"
  },
  {
    id: 3,
    title: "Sariq devni minib",
    author: "Xudoyberdi To‘xtaboyev",
    price: 38000,
    image: "images/sariq-devni-minib.png"
  },
  {
    id: 4,
    title: "Ikki eshik orasi",
    author: "O‘tkir Hoshimov",
    price: 50000,
    image: "images/ikki-eshik-orasi.png"
  },
  {
    id: 5,
    title: "Dunyoning ishlari",
    author: "O‘tkir Hoshimov",
    price: 40000,
    image: "images/dunyoning-ishlari.png"
  },
  {
    id: 6,
    title: "Shum bola",
    author: "G‘afur G‘ulom",
    price: 35000,
    image: "images/shum-bola.png"
  },
  {
    id: 7,
    title: "Yulduzli tunlar",
    author: "Pirimqul Qodirov",
    price: 55000,
    image: "images/yulduzli-tunlar.png"
  },
  {
    id: 8,
    title: "Alkimyogar",
    author: "Paulo Coelho",
    price: 48000,
    image: "images/alkimyogar.png"
  },
  {
    id: 9,
    title: "Тасаввуф ва унинг ҳақиқати ҳақида",
    author: "Имом Абу Абдураҳмон Суламий",
    price: 100000,
    image: "images/tasavvuf.png"
  },
  {
    id: 10,
    title: "Ойша розияллоҳу анҳо — мўминларнинг онаси",
    author: "Муаллиф муқовада кўрсатилмаган",
    price: 100000,
    image: "images/oysha.png"
  },
  {
    id: 11,
    title: "Фатима розияллоҳу анҳо",
    author: "Муаллиф муқовада кўрсатилмаган",
    price: 100000,
    image: "images/fotima.png"
  },
  {
    id: 12,
    title: "Расулуллоҳ соллаллоҳу алайҳи васалламнинг қизлари",
    author: "Муаллиф муқовада кўрсатилмаган",
    price: 100000,
    image: "images/rasululloh-qizlari.png"
  },
  {
    id: 13,
    title: "Ҳабибимиз орамизда бўлсалар",
    author: "Аҳмад Шуқайрий",
    price: 100000,
    image: "images/habibimiz.png"
  },
  {
    id: 14,
    title: "Хадиджа бинт Хувайлид розияллоҳу анҳо",
    author: "Абдуссалом Ашрий ва Муҳаммад Абдулғани Ҳасан",
    price: 100000,
    image: "images/xadicha.png"
  },
  {
    id: 15,
    title: "Марям бинти Имрон розияллоҳу анҳо",
    author: "Муаллиф муқовада кўрсатилмаган",
    price: 100000,
    image: "images/maryam.png"
  },
  {
    id: 16,
    title: "АЛЛОҲ кимни яхши кўради?",
    author: "Муаллиф муқовада кўрсатилмаган",
    price: 100000,
    image: "images/alloh-kimni-yaxshi-koradi.png"
  },
  {
    id: 17,
    title: "Дунёдаги энг бахтли аёл",
    author: "Доктор Оиз Қарний",
    price: 100000,
    image: "images/eng-baxtli-ayol.png"
  },
  {
    id: 18,
    title: "Далоилул Хайрот",
    author: "Имом Жазулий",
    price: 100000,
    image: "images/daloilul-xayrot.png"
  }
];

/* =====================================================
   2. YORDAMCHI FUNKSIYALAR
===================================================== */

const grid = document.getElementById("books-grid");
const cartPanel = document.getElementById("cart-panel");
const overlay = document.getElementById("cart-overlay");
const cartButton = document.getElementById("open-cart");

const formatPrice = number =>
  Number(number || 0).toLocaleString("uz-UZ");

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}

function readStorage(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

/* =====================================================
   3. SAQLANGAN KITOBLARNI YUKLASH
===================================================== */

const savedBooks = readStorage(BOOKS_KEY, null);

if (Array.isArray(savedBooks)) {
  books.splice(0, books.length, ...savedBooks);
}

function saveBooks() {
  localStorage.setItem(BOOKS_KEY, JSON.stringify(books));
}

/* =====================================================
   4. SAVATCHA
===================================================== */

let cart = readStorage(CART_KEY, []);

if (!Array.isArray(cart)) cart = [];

function saveCart() {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/* =====================================================
   5. BUYURTMALAR
===================================================== */

function getOrders() {
  const orders = readStorage(ORDERS_KEY, []);
  return Array.isArray(orders) ? orders : [];
}

function saveOrders(orders) {
  localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
}

/* =====================================================
   6. KITOBLARNI KO‘RSATISH
===================================================== */

function showBooks(searchText = "") {
  if (!grid) return;

  const query = searchText.toLowerCase().trim();

  const filteredBooks = books.filter(book =>
    `${book.title} ${book.author}`
      .toLowerCase()
      .includes(query)
  );

  if (filteredBooks.length === 0) {
    grid.innerHTML = "<p>Kitob topilmadi.</p>";
    return;
  }

  grid.innerHTML = filteredBooks.map(book => `
    <article class="book-card" data-book-id="${Number(book.id)}">

      <div class="book-cover">
        <img
          src="${escapeHTML(book.image)}"
          alt="${escapeHTML(book.title)} muqovasi"
          loading="lazy"
          onerror="this.style.display='none'"
        >
      </div>

      <h3>${escapeHTML(book.title)}</h3>

      <p class="book-author">
        ${escapeHTML(book.author)}
      </p>

      <p class="book-price">
        ${formatPrice(book.price)} so‘m
      </p>

      <button class="add-button" data-add="${Number(book.id)}">
        🛒 Savatchaga qo‘shish
      </button>

    </article>
  `).join("");
}

/* =====================================================
   7. XABAR (TOAST)
===================================================== */

function showToast(message) {
  const container = document.getElementById("toast-container");

  if (!container) return;

  container.innerHTML = "";

  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;

  container.appendChild(toast);

  setTimeout(() => {
    toast.classList.add("hide");
    setTimeout(() => toast.remove(), 300);
  }, 2200);
}

/* =====================================================
   8. KITOB ANIMATSIYASI
===================================================== */

function flyBook(button) {
  const card = button.closest(".book-card");

  if (!card || !cartButton) return;

  const cover = card.querySelector(".book-cover");

  if (!cover) return;

  const start = cover.getBoundingClientRect();
  const end = cartButton.getBoundingClientRect();

  const flyingBook = cover.cloneNode(true);

  flyingBook.classList.add("flying-book");

  flyingBook.style.left = start.left + "px";
  flyingBook.style.top = start.top + "px";
  flyingBook.style.width = start.width + "px";
  flyingBook.style.height = start.height + "px";

  document.body.appendChild(flyingBook);

  requestAnimationFrame(() => {
    flyingBook.style.left = (end.left + end.width / 2) + "px";
    flyingBook.style.top = (end.top + end.height / 2) + "px";
    flyingBook.style.width = "15px";
    flyingBook.style.height = "20px";
    flyingBook.style.opacity = "0";
    flyingBook.style.transform = "rotate(25deg) scale(0.2)";
  });

  setTimeout(() => flyingBook.remove(), 750);
}

/* =====================================================
   9. SAVATCHAGA QO‘SHISH
===================================================== */

function addToCart(id, button) {
  const book = books.find(item => item.id === Number(id));

  if (!book) return;

  const existing = cart.find(item => item.id === Number(id));

  if (button) flyBook(button);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({
      ...book,
      quantity: 1
    });
  }

  updateCart();

  if (cartButton) {
    cartButton.classList.remove("cart-bounce");
    void cartButton.offsetWidth;
    cartButton.classList.add("cart-bounce");
  }

  showToast(`✓ ${book.title} savatchaga qo‘shildi`);
}

/* =====================================================
   10. SAVATCHADAN O‘CHIRISH
===================================================== */

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== Number(id));

  updateCart();

  showToast("Kitob savatchadan olib tashlandi");
}

/* =====================================================
   11. SAVATCHANI YANGILASH
===================================================== */

function updateCart() {
  const items = document.getElementById("cart-items");

  if (!items) return;

  const count = cart.reduce(
    (sum, item) => sum + Number(item.quantity || 0), 0
  );

  const total = cart.reduce(
    (sum, item) =>
      sum + Number(item.price) * Number(item.quantity), 0
  );

  document.getElementById("cart-count").textContent = count;

  document.getElementById("cart-total").textContent =
    formatPrice(total);

  if (cart.length === 0) {
    items.innerHTML = `
      <div class="empty-cart">
        <p>🛒</p>
        <p>Savatchangiz hozircha bo‘sh.</p>
      </div>
    `;
  } else {
    items.innerHTML = cart.map(item => `
      <div class="cart-item">

        <div>
          <strong>${escapeHTML(item.title)}</strong>
          <p>${Number(item.quantity)} dona</p>
          <p>${formatPrice(item.price * item.quantity)} so‘m</p>
        </div>

        <button data-remove="${Number(item.id)}">
          O‘chirish
        </button>

      </div>
    `).join("");
  }

  saveCart();
}

/* =====================================================
   12. SAVATCHANI OCHISH / YOPISH
===================================================== */

function openCart() {
  cartPanel?.classList.add("open");
  overlay?.classList.add("open");
}

function closeCart() {
  cartPanel?.classList.remove("open");
  overlay?.classList.remove("open");
}

/* =====================================================
   13. BUYURTMA OYNASI DIZAYNI
===================================================== */

const orderStyles = document.createElement("style");

orderStyles.textContent = `
  #order-modal {
    display:none;
    position:fixed;
    inset:0;
    z-index:2000;
    background:rgba(0,0,0,.65);
    padding:20px;
    overflow-y:auto;
    align-items:center;
    justify-content:center;
  }

  #order-modal.open {
    display:flex;
  }

  .order-box {
    width:100%;
    max-width:540px;
    background:#F8F6F0;
    border-radius:18px;
    padding:28px;
    position:relative;
    box-shadow:0 20px 70px #0004;
    max-height:90vh;
    overflow-y:auto;
    animation:orderAppear .3s ease;
  }

  @keyframes orderAppear {
    from {opacity:0;transform:translateY(20px)}
    to {opacity:1;transform:translateY(0)}
  }

  .order-title {
    font-family:'Playfair Display',serif;
    color:#173D35;
    font-size:27px;
    margin-bottom:7px;
  }

  .order-subtitle {
    color:#777;
    font-size:13px;
    margin-bottom:22px;
  }

  .order-close {
    position:absolute;
    top:17px;
    right:20px;
    background:none;
    border:none;
    font-size:27px;
    color:#173D35;
    cursor:pointer;
  }

  .order-products {
    background:white;
    border-radius:12px;
    padding:16px;
    margin-bottom:20px;
  }

  .order-product {
    display:flex;
    justify-content:space-between;
    gap:12px;
    padding:9px 0;
    border-bottom:1px solid #eee;
    font-size:13px;
    color:#333;
  }

  .order-product:last-child {
    border-bottom:none;
  }

  .order-total-row {
    display:flex;
    justify-content:space-between;
    gap:10px;
    margin-top:14px;
    font-weight:700;
    color:#173D35;
  }

  .order-field {
    margin-bottom:15px;
  }

  .order-field label {
    display:block;
    font-size:13px;
    font-weight:600;
    color:#173D35;
    margin-bottom:7px;
  }

  .order-field input,
  .order-field textarea {
    width:100%;
    padding:13px 14px;
    border:1px solid #ddd6c8;
    border-radius:9px;
    outline:none;
    background:white;
    font:inherit;
    font-size:14px;
  }

  .order-field textarea {
    resize:vertical;
    min-height:75px;
  }

  .order-field input:focus,
  .order-field textarea:focus {
    border-color:#C6A66B;
    box-shadow:0 0 0 3px #c6a66b22;
  }

  .order-submit,
  .order-copy,
  .order-telegram {
    width:100%;
    border:none;
    border-radius:30px;
    padding:14px;
    font-weight:700;
    cursor:pointer;
    margin-top:10px;
    font-size:14px;
    transition:.25s;
  }

  .order-submit,
  .order-telegram {
    background:#173D35;
    color:white;
  }

  .order-submit:hover,
  .order-telegram:hover {
    background:#C6A66B;
    color:#102D27;
  }

  .order-copy {
    background:#C6A66B;
    color:#102D27;
  }

  .order-result {
    display:none;
    margin-top:20px;
    border-top:1px solid #ddd6c8;
    padding-top:20px;
  }

  .order-result textarea {
    width:100%;
    min-height:210px;
    padding:12px;
    border:1px solid #ddd6c8;
    border-radius:9px;
    background:white;
    font:inherit;
    font-size:12px;
    line-height:1.6;
    resize:vertical;
  }

  .order-success {
    color:#173D35;
    font-weight:700;
    margin-bottom:12px;
  }

  .order-note {
    color:#777;
    font-size:12px;
    line-height:1.6;
    margin-top:12px;
  }

  @media(max-width:600px) {
    #order-modal {padding:10px}
    .order-box {padding:22px 17px}
    .order-title {font-size:23px}
  }
`;

document.head.appendChild(orderStyles);

/* =====================================================
   14. BUYURTMA OYNASINI YARATISH
===================================================== */

const orderModal = document.createElement("div");

orderModal.id = "order-modal";

orderModal.innerHTML = `
  <div class="order-box">

    <button class="order-close" id="order-close" type="button">×</button>

    <h2 class="order-title">Buyurtma rasmiylashtirish</h2>

    <p class="order-subtitle">
      KITOBXON — Har bir kitob, yangi bir olam.
    </p>

    <div class="order-products" id="order-products"></div>

    <form id="order-form">

      <div class="order-field">
        <label for="customer-name">Ism-familiyangiz *</label>
        <input
          id="customer-name"
          name="customerName"
          type="text"
          placeholder="Masalan: Ali Valiyev"
          autocomplete="name"
          required
          maxlength="100"
        >
      </div>

      <div class="order-field">
        <label for="customer-phone">Telefon raqamingiz *</label>
        <input
          id="customer-phone"
          name="phone"
          type="tel"
          placeholder="+998 90 123 45 67"
          autocomplete="tel"
          required
          maxlength="25"
        >
      </div>

      <div class="order-field">
        <label for="customer-address">Yetkazib berish manzili *</label>
        <textarea
          id="customer-address"
          name="address"
          placeholder="Viloyat, tuman, ko‘cha, uy raqami..."
          required
          maxlength="400"
        ></textarea>
      </div>

      <div class="order-field">
        <label for="customer-comment">Qo‘shimcha izoh</label>
        <textarea
          id="customer-comment"
          name="comment"
          placeholder="Qo‘shimcha izoh..."
          maxlength="500"
        ></textarea>
      </div>

      <button class="order-submit" type="submit">
        Buyurtmani tayyorlash
      </button>

    </form>

    <div class="order-result" id="order-result">

      <p class="order-success">✓ Buyurtmangiz tayyor!</p>

      <textarea id="order-message" readonly></textarea>

      <button class="order-copy" id="order-copy" type="button">
        📋 Buyurtma matnini nusxalash
      </button>

      <button class="order-telegram" id="order-telegram" type="button">
        ✈ Telegramga yuborish
      </button>

      <p class="order-note">
        Telegram ochilgach, xabarni tekshiring va
        Yuborish tugmasini bosing.
      </p>

    </div>

  </div>
`;

document.body.appendChild(orderModal);

/* =====================================================
   15. BUYURTMA MA’LUMOTLARI
===================================================== */

function renderOrderProducts() {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  document.getElementById("order-products").innerHTML = `
    <strong style="color:#173D35">📚 Tanlangan kitoblar</strong>

    ${cart.map(item => `
      <div class="order-product">
        <span>
          ${escapeHTML(item.title)} × ${Number(item.quantity)}
        </span>

        <strong>
          ${formatPrice(item.price * item.quantity)} so‘m
        </strong>
      </div>
    `).join("")}

    <div class="order-total-row">
      <span>Jami kitoblar:</span>
      <span>${count} dona</span>
    </div>

    <div class="order-total-row">
      <span>Umumiy summa:</span>
      <span>${formatPrice(total)} so‘m</span>
    </div>

    <p style="font-size:11px;color:#888;margin-top:10px">
      Yetkazib berish narxi alohida kelishiladi.
    </p>
  `;
}

function openOrderModal() {
  if (cart.length === 0) {
    showToast("Avval savatchaga kitob qo‘shing!");
    return;
  }

  closeCart();
  renderOrderProducts();

  document.getElementById("order-form").reset();
  document.getElementById("order-form").style.display = "block";
  document.getElementById("order-result").style.display = "none";

  orderModal.classList.add("open");
}

function closeOrderModal() {
  orderModal.classList.remove("open");
}

/* =====================================================
   16. BUYURTMA MATNINI YARATISH
===================================================== */

function createOrderMessage(formData) {
  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity, 0
  );

  const count = cart.reduce(
    (sum, item) => sum + item.quantity, 0
  );

  const orderNumber = "KB-" + Date.now().toString().slice(-8);

  const products = cart.map((item, index) =>
    `${index + 1}. ${item.title}\n` +
    `   Soni: ${item.quantity} dona\n` +
    `   Narxi: ${formatPrice(item.price * item.quantity)} so‘m`
  ).join("\n\n");

  const message = `
📚 KITOBXON — YANGI BUYURTMA

🧾 Buyurtma raqami: ${orderNumber}

👤 Ism-familiya: ${formData.customerName}
📞 Telefon: ${formData.phone}
📍 Manzil: ${formData.address}

📖 BUYURTMA TARKIBI:

${products}

━━━━━━━━━━━━━━━━

📦 Jami kitoblar: ${count} dona
💰 Umumiy summa: ${formatPrice(total)} so‘m
🚚 Yetkazib berish: Alohida kelishiladi

📝 Izoh: ${formData.comment || "Izoh yo‘q"}

KITOBXON
Har bir kitob — yangi bir olam.
`.trim();

  return {
    message,
    orderNumber,
    total
  };
}

/* =====================================================
   17. BUYURTMANI SAQLASH
===================================================== */

document.getElementById("order-form").addEventListener("submit", event => {
  event.preventDefault();

  if (cart.length === 0) {
    showToast("Savatchangiz bo‘sh!");
    closeOrderModal();
    return;
  }

  const form = event.currentTarget;

  if (!form.reportValidity()) return;

  const formData = {
    customerName: document.getElementById("customer-name").value.trim(),
    phone: document.getElementById("customer-phone").value.trim(),
    address: document.getElementById("customer-address").value.trim(),
    comment: document.getElementById("customer-comment").value.trim()
  };

  if (!formData.customerName || !formData.phone || !formData.address) {
    showToast("Majburiy ma’lumotlarni to‘ldiring!");
    return;
  }

  const result = createOrderMessage(formData);

  const order = {
    id: result.orderNumber,
    date: new Date().toISOString(),
    customerName: formData.customerName,
    phone: formData.phone,
    address: formData.address,
    comment: formData.comment,
    products: cart.map(item => ({
      id: item.id,
      title: item.title,
      price: item.price,
      quantity: item.quantity
    })),
    total: result.total,
    status: "Yangi"
  };

  const orders = getOrders();

  orders.unshift(order);

  saveOrders(orders);

  document.getElementById("order-message").value = result.message;

  document.getElementById("order-form").style.display = "none";
  document.getElementById("order-result").style.display = "block";

  document.getElementById("order-result").scrollIntoView({
    behavior: "smooth",
    block: "start"
  });

  showToast("Buyurtma tayyorlandi!");
});

/* =====================================================
   18. BUYURTMA NUSXALASH
===================================================== */

document.getElementById("order-copy").addEventListener("click", async () => {
  const message = document.getElementById("order-message");

  try {
    await navigator.clipboard.writeText(message.value);
    showToast("✓ Buyurtma matni nusxalandi!");
  } catch {
    message.focus();
    message.select();

    const copied = document.execCommand("copy");

    showToast(
      copied
        ? "✓ Buyurtma matni nusxalandi!"
        : "Matnni qo‘lda nusxalang."
    );
  }
});

/* =====================================================
   19. TELEGRAMGA YUBORISH
===================================================== */

document.getElementById("order-telegram").addEventListener("click", () => {
  const message = document.getElementById("order-message").value.trim();

  if (!message) {
    showToast("Buyurtma matni topilmadi!");
    return;
  }

  const telegramURL =
    `${TELEGRAM}?text=${encodeURIComponent(message)}`;

  window.open(telegramURL, "_blank", "noopener,noreferrer");
});

/* =====================================================
   20. ASOSIY TUGMALAR
===================================================== */

grid.addEventListener("click", event => {
  const button = event.target.closest("[data-add]");

  if (button) {
    addToCart(Number(button.dataset.add), button);
  }
});

document.getElementById("cart-items").addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");

  if (button) {
    removeFromCart(Number(button.dataset.remove));
  }
});

document.getElementById("open-cart").addEventListener("click", openCart);

document.getElementById("close-cart").addEventListener("click", closeCart);

overlay.addEventListener("click", closeCart);

document.getElementById("order-button").addEventListener("click", openOrderModal);

document.getElementById("search").addEventListener("input", event => {
  showBooks(event.target.value);
});

document.getElementById("order-close").addEventListener("click", closeOrderModal);

orderModal.addEventListener("click", event => {
  if (event.target === orderModal) closeOrderModal();
});

/* =====================================================
   21. ADMIN PANEL DIZAYNI
   Faqat admin elementlariga ta’sir qiladi.
===================================================== */

const adminStyles = document.createElement("style");

adminStyles.textContent = `
  #kb-admin-trigger {
    position:fixed;
    left:18px;
    bottom:16px;
    z-index:1500;
    border:1px solid rgba(198,166,107,.35);
    background:rgba(23,61,53,.76);
    color:#f8f6f0;
    padding:8px 13px;
    border-radius:30px;
    font-family:'DM Sans',sans-serif;
    font-size:11px;
    letter-spacing:.3px;
    cursor:pointer;
    opacity:.55;
    transition:opacity .25s,background .25s,transform .25s;
    box-shadow:0 3px 12px rgba(0,0,0,.08);
  }

  #kb-admin-trigger:hover {
    opacity:1;
    background:#173D35;
    transform:translateY(-2px);
  }

  #kb-admin-panel {
    display:none;
    position:fixed;
    inset:0;
    z-index:10000;
    background:#F8F6F0;
    color:#222;
    overflow-y:auto;
    font-family:'DM Sans',sans-serif;
  }

  #kb-admin-panel.kb-visible {
    display:block;
  }

  #kb-admin-panel * {
    box-sizing:border-box;
  }

  #kb-admin-panel button,
  #kb-admin-panel input,
  #kb-admin-panel textarea,
  #kb-admin-panel select {
    font:inherit;
  }

  .kb-admin-wrap {
    max-width:1120px;
    margin:auto;
    padding:30px 22px 60px;
  }

  .kb-admin-header {
    display:flex;
    justify-content:space-between;
    align-items:center;
    gap:15px;
    flex-wrap:wrap;
    padding-bottom:22px;
    border-bottom:1px solid #e7e0d3;
    margin-bottom:25px;
  }

  .kb-admin-brand {
    color:#173D35;
    font-family:'Playfair Display',serif;
    font-size:27px;
    font-weight:700;
  }

  .kb-admin-subtitle {
    color:#888;
    font-size:12px;
    margin-top:5px;
  }

  .kb-admin-btn {
    border:0;
    border-radius:7px;
    padding:11px 16px;
    background:#173D35;
    color:white;
    cursor:pointer;
    transition:.2s;
    font-size:13px;
  }

  .kb-admin-btn:hover {
    background:#C6A66B;
    color:#102D27;
  }

  .kb-admin-btn.gold {
    background:#C6A66B;
    color:#102D27;
  }

  .kb-admin-btn.red {
    background:#a84444;
    color:white;
  }

  .kb-admin-btn.light {
    background:#eee9df;
    color:#173D35;
  }

  .kb-admin-tabs {
    display:flex;
    gap:8px;
    flex-wrap:wrap;
    margin-bottom:22px;
  }

  .kb-admin-tab {
    border:1px solid #e2dacb;
    background:white;
    color:#173D35;
    border-radius:7px;
    padding:11px 17px;
    cursor:pointer;
    font-size:13px;
  }

  .kb-admin-tab.active {
    background:#173D35;
    color:white;
    border-color:#173D35;
  }

  .kb-admin-card {
    background:white;
    border:1px solid #eee8dc;
    border-radius:12px;
    padding:22px;
    margin-bottom:18px;
    box-shadow:0 5px 20px rgba(0,0,0,.035);
  }

  .kb-admin-card h3 {
    color:#173D35;
    font-family:'Playfair Display',serif;
    font-size:21px;
    margin-bottom:17px;
  }

  .kb-admin-label {
    display:block;
    color:#555;
    font-size:12px;
    font-weight:600;
    margin:12px 0 6px;
  }

  .kb-admin-input {
    width:100%;
    padding:12px 13px;
    border:1px solid #ddd6c8;
    border-radius:7px;
    outline:none;
    background:white;
    color:#222;
  }

  .kb-admin-input:focus {
    border-color:#C6A66B;
    box-shadow:0 0 0 3px #c6a66b22;
  }

  .kb-admin-book {
    display:flex;
    align-items:center;
    gap:14px;
    padding:13px 0;
    border-bottom:1px solid #eee9df;
  }

  .kb-admin-book:last-child {
    border-bottom:0;
  }

  .kb-admin-book img {
    width:48px;
    height:65px;
    object-fit:contain;
    background:#f8f6f0;
    border-radius:5px;
  }

  .kb-admin-book-info {
    flex:1;
    min-width:130px;
  }

  .kb-admin-book-info strong {
    display:block;
    color:#173D35;
    font-size:14px;
    margin-bottom:5px;
  }

  .kb-admin-book-info small {
    color:#888;
    font-size:12px;
  }

  .kb-admin-actions {
    display:flex;
    gap:6px;
    flex-wrap:wrap;
  }

  .kb-admin-actions button {
    padding:8px 10px;
    font-size:11px;
  }

  .kb-admin-order {
    border-bottom:1px solid #eee9df;
    padding:18px 0;
  }

  .kb-admin-order:last-child {
    border-bottom:0;
  }

  .kb-admin-order-top {
    display:flex;
    justify-content:space-between;
    gap:12px;
    flex-wrap:wrap;
  }

  .kb-admin-order strong {
    color:#173D35;
  }

  .kb-admin-order p {
    font-size:13px;
    color:#666;
    line-height:1.8;
    margin-top:5px;
    overflow-wrap:anywhere;
  }

  .kb-admin-order details {
    margin-top:10px;
    font-size:13px;
  }

  .kb-admin-order summary {
    cursor:pointer;
    color:#173D35;
    font-weight:600;
  }

  .kb-admin-status {
    padding:8px;
    border:1px solid #ddd6c8;
    border-radius:6px;
    background:white;
    color:#173D35;
    margin:8px 0;
  }

  .kb-admin-stats {
    display:grid;
    grid-template-columns:repeat(3,minmax(0,1fr));
    gap:14px;
  }

  .kb-admin-stat {
    background:white;
    border:1px solid #eee8dc;
    padding:20px;
    border-radius:12px;
  }

  .kb-admin-stat span {
    display:block;
    color:#888;
    font-size:12px;
  }

  .kb-admin-stat strong {
    display:block;
    color:#173D35;
    font-size:23px;
    margin-top:10px;
    overflow-wrap:anywhere;
  }

  .kb-admin-login {
    width:calc(100% - 30px);
    max-width:390px;
    margin:12vh auto;
    padding:30px;
    background:white;
    border:1px solid #eee8dc;
    border-radius:14px;
    box-shadow:0 12px 45px rgba(0,0,0,.08);
  }

  .kb-admin-login h2 {
    color:#173D35;
    font-family:'Playfair Display',serif;
    margin-bottom:9px;
  }

  .kb-admin-login p {
    color:#888;
    font-size:13px;
    margin-bottom:20px;
  }

  .kb-admin-empty {
    text-align:center;
    padding:30px 10px;
    color:#999;
    font-size:14px;
  }

  .kb-admin-error {
    color:#a84444;
    font-size:12px;
    margin-top:10px;
  }

  @media(max-width:700px) {
    .kb-admin-wrap {
      padding:20px 13px 45px;
    }

    .kb-admin-stats {
      grid-template-columns:repeat(2,minmax(0,1fr));
    }

    .kb-admin-card {
      padding:16px;
    }

    .kb-admin-book {
      align-items:flex-start;
      flex-wrap:wrap;
    }

    .kb-admin-actions {
      width:100%;
      padding-left:60px;
    }
  }

  @media(max-width:400px) {
    .kb-admin-stats {
      grid-template-columns:1fr;
    }
  }
`;

document.head.appendChild(adminStyles);

/* =====================================================
   22. ADMIN PANEL HTML
===================================================== */

const adminTrigger = document.createElement("button");

adminTrigger.id = "kb-admin-trigger";
adminTrigger.type = "button";
adminTrigger.textContent = "⚙ Admin";

document.body.appendChild(adminTrigger);

const adminPanel = document.createElement("div");

adminPanel.id = "kb-admin-panel";

adminPanel.innerHTML = `
  <div id="kb-admin-login" class="kb-admin-login">

    <h2>📖 KITOBXON</h2>
    <p>Admin boshqaruv paneli</p>

    <label class="kb-admin-label" for="kb-admin-password">
      Admin paroli
    </label>

    <input
      class="kb-admin-input"
      id="kb-admin-password"
      type="password"
      placeholder="Parolni kiriting"
    >

    <button
      class="kb-admin-btn"
      id="kb-admin-login-btn"
      style="width:100%;margin-top:15px"
    >
      Kirish →
    </button>

    <div class="kb-admin-error" id="kb-admin-error"></div>

    <button
      class="kb-admin-btn light"
      id="kb-admin-login-close"
      style="width:100%;margin-top:10px"
    >
      Yopish
    </button>

  </div>

  <div class="kb-admin-wrap" id="kb-admin-dashboard" style="display:none">

    <div class="kb-admin-header">

      <div>
        <div class="kb-admin-brand">KITOBXON.</div>
        <div class="kb-admin-subtitle">Boshqaruv paneli</div>
      </div>

      <div class="kb-admin-actions">
        <button class="kb-admin-btn light" id="kb-admin-close">
          Saytga qaytish
        </button>

        <button class="kb-admin-btn red" id="kb-admin-logout">
          Chiqish
        </button>
      </div>

    </div>

    <div class="kb-admin-tabs">

      <button class="kb-admin-tab active" data-admin-tab="books">
        📚 Kitoblar
      </button>

      <button class="kb-admin-tab" data-admin-tab="orders">
        🛒 Buyurtmalar
      </button>

      <button class="kb-admin-tab" data-admin-tab="stats">
        📊 Statistika
      </button>

    </div>

    <div id="kb-admin-content"></div>

  </div>
`;

document.body.appendChild(adminPanel);

/* =====================================================
   23. ADMIN PANELNI OCHISH / YOPISH
===================================================== */

function openAdminPanel() {
  adminPanel.classList.add("kb-visible");

  document.getElementById("kb-admin-login").style.display = "block";
  document.getElementById("kb-admin-dashboard").style.display = "none";

  document.getElementById("kb-admin-password").value = "";
  document.getElementById("kb-admin-error").textContent = "";
}

function closeAdminPanel() {
  adminPanel.classList.remove("kb-visible");
}

adminTrigger.addEventListener("click", openAdminPanel);

document.getElementById("kb-admin-login-close").addEventListener(
  "click",
  closeAdminPanel
);

document.getElementById("kb-admin-close").addEventListener(
  "click",
  closeAdminPanel
);

/* =====================================================
   24. ADMIN LOGIN
===================================================== */

function adminLogin() {
  const password = document.getElementById("kb-admin-password").value;

  if (password !== ADMIN_PASSWORD) {
    document.getElementById("kb-admin-error").textContent =
      "Parol noto‘g‘ri. Qayta urinib ko‘ring.";
    return;
  }

  document.getElementById("kb-admin-login").style.display = "none";
  document.getElementById("kb-admin-dashboard").style.display = "block";

  adminRenderBooks();
}

document.getElementById("kb-admin-login-btn").addEventListener(
  "click",
  adminLogin
);

document.getElementById("kb-admin-password").addEventListener(
  "keydown",
  event => {
    if (event.key === "Enter") adminLogin();
  }
);

document.getElementById("kb-admin-logout").addEventListener("click", () => {
  document.getElementById("kb-admin-login").style.display = "block";
  document.getElementById("kb-admin-dashboard").style.display = "none";
  document.getElementById("kb-admin-password").value = "";
  document.getElementById("kb-admin-error").textContent = "";

  closeAdminPanel();
});

/* =====================================================
   25. ADMIN BO‘LIMLARI
===================================================== */

adminPanel.querySelectorAll("[data-admin-tab]").forEach(tab => {
  tab.addEventListener("click", () => {
    adminPanel.querySelectorAll("[data-admin-tab]").forEach(item => {
      item.classList.remove("active");
    });

    tab.classList.add("active");

    if (tab.dataset.adminTab === "books") adminRenderBooks();
    if (tab.dataset.adminTab === "orders") adminRenderOrders();
    if (tab.dataset.adminTab === "stats") adminRenderStats();
  });
});

/* =====================================================
   26. ADMIN KITOBLAR BO‘LIMI
===================================================== */

function adminRenderBooks() {
  const content = document.getElementById("kb-admin-content");

  content.innerHTML = `
    <div class="kb-admin-card">

      <h3 id="kb-admin-form-title">Yangi kitob qo‘shish</h3>

      <form id="kb-admin-book-form">

        <input type="hidden" id="kb-admin-book-id">

        <label class="kb-admin-label">Kitob nomi</label>
        <input
          class="kb-admin-input"
          id="kb-admin-title"
          required
          maxlength="180"
          placeholder="Kitob nomini kiriting"
        >

        <label class="kb-admin-label">Muallif</label>
        <input
          class="kb-admin-input"
          id="kb-admin-author"
          required
          maxlength="180"
          placeholder="Muallif ismi"
        >

        <label class="kb-admin-label">Narxi (so‘m)</label>
        <input
          class="kb-admin-input"
          id="kb-admin-price"
          type="number"
          min="0"
          required
          placeholder="Masalan: 50000"
        >

        <label class="kb-admin-label">Rasm manzili</label>
        <input
          class="kb-admin-input"
          id="kb-admin-image"
          required
          placeholder="images/kitob.png"
        >

        <div style="margin-top:17px;display:flex;gap:8px;flex-wrap:wrap">

          <button class="kb-admin-btn gold" type="submit">
            Saqlash
          </button>

          <button class="kb-admin-btn light" type="button" id="kb-admin-reset">
            Tozalash
          </button>

        </div>

        <p style="font-size:11px;color:#999;margin-top:12px;line-height:1.6">
          Rasm faylini avval loyihangdagi images papkasiga joylashtir.
          Keyin uning manzilini shu yerga yoz.
        </p>

      </form>

    </div>

    <div class="kb-admin-card">

      <h3>Kitoblar katalogi (${books.length})</h3>

      <div id="kb-admin-books-list"></div>

    </div>
  `;

  const form = document.getElementById("kb-admin-book-form");

  form.addEventListener("submit", event => {
    event.preventDefault();

    const idValue = document.getElementById("kb-admin-book-id").value;

    const bookData = {
      id: idValue ? Number(idValue) : Date.now(),
      title: document.getElementById("kb-admin-title").value.trim(),
      author: document.getElementById("kb-admin-author").value.trim(),
      price: Number(document.getElementById("kb-admin-price").value),
      image: document.getElementById("kb-admin-image").value.trim()
    };

    if (
      !bookData.title ||
      !bookData.author ||
      !bookData.image ||
      !Number.isFinite(bookData.price) ||
      bookData.price < 0
    ) {
      alert("Ma’lumotlarni to‘g‘ri kiriting.");
      return;
    }

    if (idValue) {
      const index = books.findIndex(book => book.id === Number(idValue));

      if (index !== -1) {
        books[index] = bookData;
      }

      cart = cart.map(item =>
        item.id === bookData.id
          ? { ...bookData, quantity: item.quantity }
          : item
      );

    } else {
      books.push(bookData);
    }

    saveBooks();
    saveCart();
    updateCart();

    showBooks(document.getElementById("search").value);

    adminRenderBooks();

    showToast("Kitob muvaffaqiyatli saqlandi!");
  });

  document.getElementById("kb-admin-reset").addEventListener("click", () => {
    form.reset();

    document.getElementById("kb-admin-book-id").value = "";

    document.getElementById("kb-admin-form-title").textContent =
      "Yangi kitob qo‘shish";
  });

  adminRefreshBooksList();
}

/* =====================================================
   27. ADMIN KITOBLAR RO‘YXATI
===================================================== */

function adminRefreshBooksList() {
  const list = document.getElementById("kb-admin-books-list");

  if (!list) return;

  if (books.length === 0) {
    list.innerHTML = `
      <div class="kb-admin-empty">
        Hozircha kitoblar mavjud emas.
      </div>
    `;
    return;
  }

  list.innerHTML = books.map(book => `
    <div class="kb-admin-book">

      <img
        src="${escapeHTML(book.image)}"
        alt="${escapeHTML(book.title)}"
      >

      <div class="kb-admin-book-info">
        <strong>${escapeHTML(book.title)}</strong>
        <small>${escapeHTML(book.author)}</small>
        <br>
        <small>${formatPrice(book.price)} so‘m</small>
      </div>

      <div class="kb-admin-actions">

        <button
          class="kb-admin-btn gold"
          data-book-edit="${Number(book.id)}"
        >
          Tahrirlash
        </button>

        <button
          class="kb-admin-btn red"
          data-book-delete="${Number(book.id)}"
        >
          O‘chirish
        </button>

      </div>

    </div>
  `).join("");

  list.querySelectorAll("[data-book-edit]").forEach(button => {
    button.addEventListener("click", () => {
      const book = books.find(
        item => item.id === Number(button.dataset.bookEdit)
      );

      if (!book) return;

      document.getElementById("kb-admin-book-id").value = book.id;
      document.getElementById("kb-admin-title").value = book.title;
      document.getElementById("kb-admin-author").value = book.author;
      document.getElementById("kb-admin-price").value = book.price;
      document.getElementById("kb-admin-image").value = book.image;

      document.getElementById("kb-admin-form-title").textContent =
        "Kitobni tahrirlash";

      document.getElementById("kb-admin-title").scrollIntoView({
        behavior: "smooth",
        block: "center"
      });
    });
  });

  list.querySelectorAll("[data-book-delete]").forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.dataset.bookDelete);

      const book = books.find(item => item.id === id);

      if (!book) return;

      if (!confirm(`"${book.title}" kitobini o‘chirmoqchimisiz?`)) {
        return;
      }

      const index = books.findIndex(item => item.id === id);

      if (index !== -1) books.splice(index, 1);

      cart = cart.filter(item => item.id !== id);

      saveBooks();
      saveCart();
      updateCart();

      showBooks(document.getElementById("search").value);

      adminRenderBooks();

      showToast("Kitob o‘chirildi.");
    });
  });
}

/* =====================================================
   28. ADMIN BUYURTMALAR BO‘LIMI
===================================================== */

function adminRenderOrders() {
  const content = document.getElementById("kb-admin-content");
  const orders = getOrders();

  content.innerHTML = `
    <div class="kb-admin-card">

      <h3>Buyurtmalar (${orders.length})</h3>

      <div id="kb-admin-orders-list"></div>

    </div>
  `;

  const list = document.getElementById("kb-admin-orders-list");

  if (orders.length === 0) {
    list.innerHTML = `
      <div class="kb-admin-empty">
        Hozircha buyurtmalar mavjud emas.
      </div>
    `;
    return;
  }

  list.innerHTML = orders.map((order, index) => `
    <div class="kb-admin-order">

      <div class="kb-admin-order-top">

        <div>
          <strong>${escapeHTML(order.id)}</strong>

          <p>👤 ${escapeHTML(order.customerName)}</p>
          <p>📞 ${escapeHTML(order.phone)}</p>
          <p>📍 ${escapeHTML(order.address)}</p>
          <p>💰 ${formatPrice(order.total)} so‘m</p>
          <p>📅 ${new Date(order.date).toLocaleString("uz-UZ")}</p>

          <details>
            <summary>Buyurtma tarkibini ko‘rish</summary>

            <div style="padding:10px 0">

              ${(order.products || []).map(product => `
                <p>
                  ${escapeHTML(product.title)}
                  — ${Number(product.quantity)} dona
                  — ${formatPrice(Number(product.price) * Number(product.quantity))} so‘m
                </p>
              `).join("")}

              <p>Izoh: ${escapeHTML(order.comment || "Izoh yo‘q")}</p>

            </div>
          </details>

        </div>

        <div>

          <label class="kb-admin-label">Buyurtma holati</label>

          <select class="kb-admin-status" data-order-status="${index}">

            ${[
              "Yangi",
              "Tasdiqlandi",
              "Yetkazilmoqda",
              "Yakunlandi",
              "Bekor qilindi"
            ].map(status => `
              <option
                value="${status}"
                ${order.status === status ? "selected" : ""}
              >
                ${status}
              </option>
            `).join("")}

          </select>

          <br>

          <button
            class="kb-admin-btn red"
            data-order-delete="${index}"
          >
            Buyurtmani o‘chirish
          </button>

        </div>

      </div>

    </div>
  `).join("");

  list.querySelectorAll("[data-order-status]").forEach(select => {
    select.addEventListener("change", () => {
      const updatedOrders = getOrders();
      const order = updatedOrders[Number(select.dataset.orderStatus)];

      if (!order) return;

      order.status = select.value;

      saveOrders(updatedOrders);

      showToast("Buyurtma holati yangilandi.");
    });
  });

  list.querySelectorAll("[data-order-delete]").forEach(button => {
    button.addEventListener("click", () => {
      if (!confirm("Bu buyurtmani o‘chirmoqchimisiz?")) return;

      const updatedOrders = getOrders();

      updatedOrders.splice(Number(button.dataset.orderDelete), 1);

      saveOrders(updatedOrders);

      adminRenderOrders();

      showToast("Buyurtma o‘chirildi.");
    });
  });
}

/* =====================================================
   29. ADMIN STATISTIKA
===================================================== */

function adminRenderStats() {
  const content = document.getElementById("kb-admin-content");

  const orders = getOrders();

  const newOrders = orders.filter(
    order => order.status === "Yangi"
  ).length;

  const completedOrders = orders.filter(
    order => order.status === "Yakunlandi"
  );

  const completedTotal = completedOrders.reduce(
    (sum, order) => sum + Number(order.total || 0), 0
  );

  const allTotal = orders.reduce(
    (sum, order) => sum + Number(order.total || 0), 0
  );

  content.innerHTML = `
    <h3 style="color:#173D35;font-family:'Playfair Display',serif;margin-bottom:17px">
      Do‘kon statistikasi
    </h3>

    <div class="kb-admin-stats">

      <div class="kb-admin-stat">
        <span>Jami kitoblar</span>
        <strong>${books.length}</strong>
      </div>

      <div class="kb-admin-stat">
        <span>Jami buyurtmalar</span>
        <strong>${orders.length}</strong>
      </div>

      <div class="kb-admin-stat">
        <span>Yangi buyurtmalar</span>
        <strong>${newOrders}</strong>
      </div>

      <div class="kb-admin-stat">
        <span>Yakunlangan buyurtmalar</span>
        <strong>${completedOrders.length}</strong>
      </div>

      <div class="kb-admin-stat">
        <span>Yakunlangan buyurtmalar summasi</span>
        <strong>${formatPrice(completedTotal)} so‘m</strong>
      </div>

      <div class="kb-admin-stat">
        <span>Barcha buyurtmalar summasi</span>
        <strong>${formatPrice(allTotal)} so‘m</strong>
      </div>

    </div>
  `;
}

/* =====================================================
   30. ESCAPE TUGMASI
===================================================== */

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeCart();
    closeOrderModal();

    if (adminPanel.classList.contains("kb-visible")) {
      closeAdminPanel();
    }
  }
});

/* =====================================================
   31. SAYTNI ISHGA TUSHIRISH
===================================================== */

showBooks();
updateCart();

/* =====================================================
   KITOBXON — TUGADI
===================================================== */
