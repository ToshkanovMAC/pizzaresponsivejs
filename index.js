const productsTop = [
  {
    id: "italian",
    name: "Italian",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht, oregano.",
    img: "img/pizza.png",
    basePrice: 8.35,
    featured: false
  },
  {
    id: "venecia",
    name: "Venecia",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Pomidor sousi, pishloq, zaytun, qo'ziqorin, ko'katlar.",
    img: "img/pizza.png",
    basePrice: 7.35,
    featured: false
  },
  {
    id: "meat",
    name: "Meat",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Mol go'shti, kolbasa, pishloq, pomidor sousi, piyoz, zaytun.",
    img: "img/pizza.png",
    basePrice: 9.35,
    featured: true
  },
  {
    id: "cheese",
    name: "Cheese",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Mozzarella, cheddar, parmesan, pomidor sousi, oregano.",
    img: "img/pizza.png",
    basePrice: 8.35,
    featured: false
  }
];

const productsBottom = [
  {
    id: "argentina",
    name: "Argentina",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Mol go'shti, piyoz, pomidor, pishloq, zaytun, ko'katlar.",
    img: "img/pizza.png",
    basePrice: 7.35,
    featured: false
  },
  {
    id: "gribnaya",
    name: "Gribnaya",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Qo'ziqorin, pishloq, qaymoqli sous, piyoz, oregano.",
    img: "img/pizza.png",
    basePrice: 6.35,
    featured: false
  },
  {
    id: "tomato",
    name: "Tomato",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Pomidor, pishloq, zaytun, rayhon, oregano.",
    img: "img/pizza.png",
    basePrice: 7.35,
    featured: false
  },
  {
    id: "italianx2",
    name: "Italian x2",
    desc: "Tarkibi: piyoz, kartoshka, pomidor, qo'ziqorin, pishloq, zaytun, go'sht...",
    ingredients: "Italian retsepti + qo'shimcha pishloq (double).",
    img: "img/pizza.png",
    basePrice: 8.35,
    featured: false
  }
];

const sizeRules = {
  22: 0.90,
  28: 1.00,
  33: 1.15
};

const state = new Map();

function formatPrice(n) {
  const s = n.toFixed(2).replace(".", ",");
  return `${s}$`;
}

function getItemState(id) {
  if (!state.has(id)) state.set(id, { size: 28, qty: 1 });
  return state.get(id);
}

function calcPrice(basePrice, size) {
  const k = sizeRules[size] ?? 1;
  return basePrice * k;
}

function showToast(text) {
  const toast = document.getElementById("toast");
  toast.textContent = text;
  toast.classList.add("is-show");
  clearTimeout(showToast._t);
  showToast._t = setTimeout(() => toast.classList.remove("is-show"), 1400);
}

function cardTemplate(product) {
  const st = getItemState(product.id);
  const price = calcPrice(product.basePrice, st.size);

  return `
    <article class="card ${product.featured ? "is-featured" : ""}" data-id="${product.id}">
      <img class="pizza" src="${product.img}" alt="${product.name}" />
      <h3 class="name">${product.name}</h3>
      <p class="desc">${product.desc}</p>

      <div class="sizes" role="group" aria-label="O'lcham tanlash">
        ${[22, 28, 33].map(sz => `
          <button class="size ${st.size === sz ? "is-active" : ""}" data-action="size" data-size="${sz}" type="button">${sz}</button>
        `).join("")}
      </div>

      <button class="ghost" data-action="toggle-ingredients" type="button">+ Tarkibi</button>
      <div class="ingredients" data-ingredients>
        ${product.ingredients}
      </div>

      <div class="buy">
        <span class="price" data-price>${formatPrice(price)}</span>

        <div class="qty" aria-label="Soni">
          <button class="qty-btn" data-action="minus" type="button">-</button>
          <span class="qty-num" data-qty>${st.qty}</span>
          <button class="qty-btn is-plus" data-action="plus" type="button">+</button>
        </div>
      </div>

      <button class="cta" data-action="order" type="button">Buyurtma berish</button>
    </article>
  `;
}

function renderList(el, products) {
  el.innerHTML = products.map(cardTemplate).join("");
}

function handleClick(e) {
  const btn = e.target.closest("button");
  if (!btn) return;

  const card = e.target.closest(".card");
  if (!card) return;

  const id = card.dataset.id;
  const st = getItemState(id);

  const action = btn.dataset.action;

  if (action === "size") {
    const size = Number(btn.dataset.size);
    st.size = size;

    card.querySelectorAll(".size").forEach(b => b.classList.remove("is-active"));
    btn.classList.add("is-active");

    const product = [...productsTop, ...productsBottom].find(p => p.id === id);
    const newPrice = calcPrice(product.basePrice, st.size);
    card.querySelector("[data-price]").textContent = formatPrice(newPrice);

    showToast(`${product.name}: ${size} sm tanlandi`);
    return;
  }

  if (action === "minus") {
    st.qty = Math.max(1, st.qty - 1);
    card.querySelector("[data-qty]").textContent = st.qty;
    return;
  }

  if (action === "plus") {
    st.qty = Math.min(99, st.qty + 1);
    card.querySelector("[data-qty]").textContent = st.qty;
    return;
  }

  if (action === "toggle-ingredients") {
    const box = card.querySelector("[data-ingredients]");
    const open = box.classList.toggle("is-open");
    btn.textContent = open ? "− Tarkibi" : "+ Tarkibi";
    return;
  }

  if (action === "order") {
    const product = [...productsTop, ...productsBottom].find(p => p.id === id);
    const unit = calcPrice(product.basePrice, st.size);
    const total = unit * st.qty;

    showToast(`${product.name} (${st.size}) x${st.qty} = ${formatPrice(total)}`);
    return;
  }
}
document.addEventListener("DOMContentLoaded", () => {
  const topGrid = document.getElementById("topGrid");
  const bottomGrid = document.getElementById("bottomGrid");

  renderList(topGrid, productsTop);
  renderList(bottomGrid, productsBottom);

  topGrid.addEventListener("click", handleClick);
  bottomGrid.addEventListener("click", handleClick);
});
