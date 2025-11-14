
/* Basic data for products (replace images/fields as needed) */
const PRODUCTS = {
  aurora: {
    name: "Aurora",
    meta: "A-line · Lace",
    desc: "Romantic A-line dress with delicate lace and soft movement.",
    img: "assets/img/dress1.jpg"
  },
  serene: {
    name: "Serene",
    meta: "Sheath · Silk",
    desc: "Minimal silk sheath for a clean, modern silhouette.",
    img: "assets/img/dress2.jpg"
  },
  celeste: {
    name: "Celeste",
    meta: "Ball gown · Tulle",
    desc: "Classic ball gown with airy layers and a defined waist.",
    img: "assets/img/dress3.jpg"
  },
  ivy: {
    name: "Ivy",
    meta: "Mermaid · Satin",
    desc: "Contemporary mermaid cut in luminous satin.",
    img: "assets/img/dress4.jpg"
  }
};

/* Utilities */
function $(sel, scope=document){ return scope.querySelector(sel); }
function $all(sel, scope=document){ return Array.from(scope.querySelectorAll(sel)); }

/* Theme toggle + year */
(function initTheme(){
  const root = document.documentElement;
  const saved = localStorage.getItem("theme");
  if(saved === "dark"){ root.classList.add("dark"); }
  const btn = document.getElementById("themeToggle");
  if(btn){
    btn.addEventListener("click", () => {
      root.classList.toggle("dark");
      localStorage.setItem("theme", root.classList.contains("dark") ? "dark" : "light");
      btn.setAttribute("aria-pressed", root.classList.contains("dark") ? "true" : "false");
    });
  }
  const y = document.getElementById("year");
  if(y) y.textContent = new Date().getFullYear();
})();

/* Cart operations (localStorage) */
const CART_KEY = "wb_cart";
function getCart(){ try{ return JSON.parse(localStorage.getItem(CART_KEY)) || []; }catch{ return []; } }
function setCart(items){ localStorage.setItem(CART_KEY, JSON.stringify(items)); updateCartCount(); }
function updateCartCount(){
  const count = getCart().length;
  const badge = document.getElementById("cartCount");
  if(badge){ badge.textContent = count; }
}
function addToCart(id, size){
  const product = PRODUCTS[id];
  if(!product) return;
  const items = getCart();
  items.push({ id, size });
  setCart(items);
  // jQuery effect feedback
  if(window.jQuery){
    $("#cartCount").fadeOut(100).fadeIn(200);
  }
}
updateCartCount();

/* Contact form validation */
(function(){
  const form = document.getElementById("contactForm");
  if(!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    let valid = true;
    $all("input[required], textarea[required]", form).forEach(field => {
      if(!field.checkValidity()){
        field.classList.add("is-invalid");
        valid = false;
      }else{
        field.classList.remove("is-invalid");
      }
    });
    const email = document.getElementById("email");
    if(email && !email.checkValidity()){ email.classList.add("is-invalid"); valid = false; }
    const phone = document.getElementById("phone");
    if(phone && !phone.checkValidity()){ phone.classList.add("is-invalid"); valid = false; }
    if(valid){
      document.getElementById("formAlert").classList.remove("d-none");
      form.reset();
    }
  });
})();

/* Products page: filters, search, quick view */
(function(){
  const grid = document.getElementById("productGrid");
  if(!grid) return;

  function matchesFilters(card){
    const style = document.getElementById("filterStyle").value;
    const fabric = document.getElementById("filterFabric").value;
    const q = document.getElementById("searchInput").value.trim().toLowerCase();
    const name = card.dataset.name;
    const styleOk = (style === "all") || (card.dataset.style === style);
    const fabricOk = (fabric === "all") || (card.dataset.fabric === fabric);
    const searchOk = !q || name.includes(q);
    return styleOk && fabricOk && searchOk;
  }

  function applyFilters(){
    $all(".col-6.col-md-4.col-lg-3", grid).forEach(card => {
      if(matchesFilters(card)){
        if(window.jQuery){ $(card).stop(true, true); $(card).fadeIn(180); }
        else { card.style.display = ""; }
      }else{
        if(window.jQuery){ $(card).stop(true, true); $(card).fadeOut(180); }
        else { card.style.display = "none"; }
      }
    });
  }

  ["filterStyle", "filterFabric", "searchInput"].forEach(id => {
    const el = document.getElementById(id);
    if(el) el.addEventListener("input", applyFilters);
  });

  grid.addEventListener("click", (e) => {
    const btn = e.target.closest(".quick-view");
    if(!btn) return;
    const id = btn.dataset.id;
    const p = PRODUCTS[id];
    if(!p) return;
    document.getElementById("quickViewTitle").textContent = p.name;
    document.getElementById("quickViewDesc").textContent = p.desc + " " + p.meta;
    const img = document.getElementById("quickViewImg");
    img.src = p.img;
    img.alt = p.name + " preview";
    const add = document.getElementById("quickViewAdd");
    add.dataset.id = id;
  });

  const add = document.getElementById("quickViewAdd");
  if(add){
    add.addEventListener("click", () => {
      const id = add.dataset.id;
      const size = document.getElementById("quickViewSize").value || "M";
      addToCart(id, size);
    });
  }
})();

/* Product page: load by ?id= */
(function(){
  const params = new URLSearchParams(location.search);
  const id = params.get("id");
  if(!id || !PRODUCTS[id]) return;
  const p = PRODUCTS[id];
  const img = document.getElementById("productImg");
  const name = document.getElementById("productName");
  const meta = document.getElementById("productMeta");
  const desc = document.getElementById("productDesc");
  const btn = document.getElementById("addToCartBtn");
  if(img){ img.src = p.img; img.alt = p.name + " photo"; }
  if(name) name.textContent = p.name;
  if(meta) meta.textContent = p.meta;
  if(desc) desc.textContent = p.desc;
  if(btn){ btn.dataset.id = id; }
  btn?.addEventListener("click", () => {
    const size = document.getElementById("productSize").value || "M";
    addToCart(id, size);
  });
})();

/* Cart page */
(function(){
  const tbody = document.getElementById("cartTableBody");
  if(!tbody) return;
  function render(){
    tbody.innerHTML = "";
    const items = getCart();
    if(items.length === 0){
      tbody.innerHTML = '<tr><td colspan="3" class="text-secondary">Your cart is empty.</td></tr>';
      return;
    }
    items.forEach((it, idx) => {
      const p = PRODUCTS[it.id] || { name: it.id, img: "assets/img/dress1.jpg" };
      const tr = document.createElement("tr");
      tr.innerHTML = `
        <td>
          <div class="d-flex align-items-center gap-3">
            <img src="${p.img}" alt="${p.name} thumbnail" width="64" height="86" style="object-fit:cover" class="rounded">
            <div>
              <div class="fw-semibold">${p.name}</div>
              <small class="text-secondary">${(PRODUCTS[it.id]?.meta)||""}</small>
            </div>
          </div>
        </td>
        <td>${it.size}</td>
        <td class="text-end">
          <button class="btn btn-sm btn-outline-danger remove-item" data-index="${idx}">Remove</button>
        </td>`;
      tbody.appendChild(tr);
    });
  }
  render();
  tbody.addEventListener("click", (e) => {
    const btn = e.target.closest(".remove-item");
    if(!btn) return;
    const idx = Number(btn.dataset.index);
    const items = getCart();
    items.splice(idx, 1);
    setCart(items);
    render();
  });
  const clear = document.getElementById("clearCart");
  clear?.addEventListener("click", () => { setCart([]); render(); });
})();
function applyFilters() {
  $all(".col-6.col-md-4.col-lg-3", grid).forEach(card => {
    if(matchesFilters(card)){
      card.style.display = "";  // Показываем элемент
    } else {
      card.style.display = "none";  // Скрываем элемент
    }
  });
}
