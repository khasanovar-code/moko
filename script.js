const MENU_ITEMS = [
  { id: 1, name: 'Латте', category: 'Напитки', price: 250, volume: '350 мл', rating: 4.9, prepTime: '4 мин', badge: 'Хит гостей', origin: 'Бразилия / Эфиопия',
    shortDesc: 'Нежный классический кофе с бархатистым молоком и пенкой.',
    description: 'Двойной шот свежей арабики и пропаренное до 60°C молоко. Ноты молочного шоколада, фундука и карамельной сладости.',
    composition: 'Свежий эспрессо, цельное молоко, микропена', tastingNotes: ['Молочный шоколад', 'Фундук', 'Карамель'],
    metrics: { strength: 48, sweetness: 72, acidity: 26, body: 78 },
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85' },
  { id: 2, name: 'Матча латте', category: 'Напитки', price: 280, volume: '350 мл', rating: 4.8, prepTime: '5 мин', badge: 'Веган-опция', origin: 'Удзи, Япония',
    shortDesc: 'Тонизирующий японский зелёный чай матча с нежной пеной.',
    description: 'Церемониальная матча ручного взбивания с тёплым молоком даёт мягкий заряд бодрости и свежий сливочный вкус.',
    composition: 'Церемониальная матча, молоко или альтернатива, вода', tastingNotes: ['Зелёный чай', 'Сливки', 'Орех'],
    metrics: { strength: 42, sweetness: 65, acidity: 18, body: 70 },
    image: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=800&q=85' },
  { id: 3, name: 'Айс-кофе', category: 'Напитки', price: 260, volume: '400 мл', rating: 4.9, prepTime: '3 мин', badge: 'Освежающий', origin: 'Бразилия Сантос',
    shortDesc: 'Охлаждённый двойной эспрессо с молоком и льдом.',
    description: 'Горячий эспрессо проливаем прямо на прозрачные кубики льда, запечатывая аромат, и добавляем холодное молоко.',
    composition: 'Двойной эспрессо, холодное молоко, лёд', tastingNotes: ['Какао', 'Карамель', 'Прохлада'],
    metrics: { strength: 66, sweetness: 58, acidity: 35, body: 62 },
    image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=85' },
  { id: 4, name: 'Фирменный MOKO', category: 'Напитки', price: 290, volume: '350 мл', rating: 5.0, prepTime: '5 мин', badge: 'Выбор шефа', origin: 'MOKO Reserve',
    shortDesc: 'Авторский сливочный кофе с солёной карамелью и какао.',
    description: 'Бархатистый эспрессо, сливки, домашний карамельный сироп и щепотка морской соли — визитная карточка MOKO.',
    composition: 'Двойной эспрессо, сливки 10%, молоко, карамель, морская соль', tastingNotes: ['Солёная карамель', 'Тоффи', 'Шоколад'],
    metrics: { strength: 56, sweetness: 84, acidity: 22, body: 92 },
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=800&q=85' },
  { id: 5, name: 'Капучино', category: 'Напитки', price: 240, volume: '300 мл', rating: 4.9, prepTime: '4 мин', badge: 'Классика', origin: 'Колумбия / Бразилия',
    shortDesc: 'Пышная молочная шапка и выразительный кофейный характер.',
    description: 'Баланс плотного тела эспрессо и сладкой глянцевой пены. Прекрасно сочетается с утренним круассаном.',
    composition: 'Эспрессо, пропаренное молоко', tastingNotes: ['Тёмное какао', 'Миндаль', 'Бисквит'],
    metrics: { strength: 68, sweetness: 60, acidity: 30, body: 84 },
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=85' },
  { id: 6, name: 'Круассан', category: 'Десерты', price: 220, volume: '110 г', rating: 4.9, prepTime: 'Сразу', badge: 'Утренняя выпечка', origin: 'Пекарня MOKO',
    shortDesc: 'Воздушный слоёный круассан на фермерском масле 82,5%.',
    description: 'Холодная расстойка теста 24 часа: внутри кружевной мякиш, снаружи тонкая золотистая корочка.',
    composition: 'Мука в/с, масло 82,5%, молоко, сахар, дрожжи, соль', tastingNotes: ['Топлёное масло', 'Выпечка', 'Ваниль'],
    metrics: { strength: 0, sweetness: 45, acidity: 10, body: 85 },
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=85' },
  { id: 7, name: 'Чизкейк', category: 'Десерты', price: 260, volume: '130 г', rating: 5.0, prepTime: 'Сразу', badge: 'Бестселлер', origin: 'Рецепт Нью-Йорк',
    shortDesc: 'Нежный сливочный чизкейк на песочной основе с ягодами.',
    description: 'Медленное выпекание на водяной бане: бархатный сыр контрастирует с хрустящей основой и ягодной кислинкой.',
    composition: 'Творожный сыр, сливки 33%, печенье, масло, ягоды', tastingNotes: ['Маскарпоне', 'Малина', 'Песочный краст'],
    metrics: { strength: 0, sweetness: 78, acidity: 42, body: 90 },
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&w=800&q=85' },
  { id: 8, name: 'Шоколадное печенье', category: 'Десерты', price: 160, volume: '85 г', rating: 4.8, prepTime: 'Сразу', badge: 'К кофе', origin: 'Домашний рецепт',
    shortDesc: 'Мягкое внутри печенье с крупным тёмным шоколадом.',
    description: 'Тростниковый сахар, бельгийский тёмный шоколад 54% и щепотка морской соли для баланса.',
    composition: 'Мука, масло, тростниковый сахар, яйцо, шоколад 54%, соль', tastingNotes: ['Горький шоколад', 'Карамель', 'Масло'],
    metrics: { strength: 0, sweetness: 82, acidity: 12, body: 74 },
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=800&q=85' },
  { id: 9, name: 'Зёрна «Эфиопия»', category: 'Зёрна', price: 650, volume: '250 г', rating: 4.9, prepTime: 'Бесплатный помол', badge: '100% Арабика', origin: 'Иргачефф, Эфиопия',
    shortDesc: 'Светло-средняя обжарка с ягодными и цветочными нотами.',
    description: 'Высокогорная арабика натуральной обработки для воронки V60 и френч-пресса — смородина, персик, жасмин.',
    composition: '100% арабика, пакет с клапаном', tastingNotes: ['Смородина', 'Персик', 'Жасмин'],
    metrics: { strength: 54, sweetness: 78, acidity: 76, body: 60 },
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=800&q=85' },
  { id: 10, name: 'Зёрна «Колумбия»', category: 'Зёрна', price: 690, volume: '250 г', rating: 4.9, prepTime: 'Бесплатный помол', badge: 'Для эспрессо', origin: 'Уила, Колумбия',
    shortDesc: 'Плотная обжарка для турки и домашней кофемашины.',
    description: 'Мытая арабика с округлым телом и густой крема: оттенки апельсина, какао и тростникового сахара.',
    composition: '100% арабика, средняя обжарка', tastingNotes: ['Апельсин', 'Какао', 'Тростниковый сахар'],
    metrics: { strength: 74, sweetness: 70, acidity: 48, body: 86 },
    image: 'https://images.unsplash.com/photo-1559525839-b184a4d698c7?auto=format&fit=crop&w=800&q=85' }
];

const DEFAULT_REVIEWS = [
  { name: 'Ульзана', rating: 5, text: 'Очень вкусный кофе и уютная атмосфера! Всегда возвращаюсь за латте.', drink: 'Латте' },
  { name: 'Зика', rating: 5, text: 'Люблю заходить перед учёбой за горячим латте и свежим круассаном.', drink: 'Латте и круассан' },
  { name: 'Ригина', rating: 5, text: 'Прекрасное место для встречи с друзьями — свет, интерьер и бариста.', drink: 'Матча латте' },
  { name: 'Адилет', rating: 5, text: 'Фирменный MOKO с карамелью лучший в городе, беру и «Колумбию» домой.', drink: 'Фирменный MOKO' },
  { name: 'Алина', rating: 4, text: 'Чизкейк нежный и не приторный, удобно работать за ноутбуком.', drink: 'Чизкейк' },
  { name: 'Тимур', rating: 5, text: 'Айс-кофе спасает в жару — готовят самовывоз за 3 минуты.', drink: 'Айс-кофе' }
];

const KEYS = { cart: 'moko_cart_v2', reviews: 'moko_reviews_v2', stamps: 'moko_stamps_v2' };
const load = (k, fb) => { try { const r = localStorage.getItem(k); return r ? JSON.parse(r) : fb; } catch { return fb; } };
const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} };
const el = (tag, cls, txt) => { const n = document.createElement(tag); if (cls) n.className = cls; if (txt !== undefined) n.textContent = txt; return n; };

function toast(msg) {
  const stack = document.getElementById('toastStack');
  const node = el('div', 'toast', msg);
  stack.appendChild(node);
  setTimeout(() => { node.style.opacity = '0'; setTimeout(() => node.remove(), 260); }, 2600);
}

// Прогресс прокрутки и шапка
const scrollProgress = document.getElementById('scrollProgress');
const siteHeader = document.getElementById('siteHeader');
window.addEventListener('scroll', () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  if (scrollProgress && max > 0) scrollProgress.style.width = `${(window.scrollY / max) * 100}%`;
  siteHeader?.classList.toggle('scrolled', window.scrollY > 20);
}, { passive: true });

// Мобильное меню
const burgerBtn = document.getElementById('burgerBtn');
const mainNav = document.getElementById('mainNav');
burgerBtn?.addEventListener('click', () => {
  const open = mainNav.classList.toggle('is-open');
  burgerBtn.setAttribute('aria-expanded', String(open));
});
mainNav?.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => {
  mainNav.classList.remove('is-open');
  burgerBtn?.setAttribute('aria-expanded', 'false');
}));

// Плавное появление секций
const obs = 'IntersectionObserver' in window
  ? new IntersectionObserver((entries, o) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('is-visible'); o.unobserve(e.target); }
    }), { threshold: 0.12 })
  : null;
document.querySelectorAll('.reveal').forEach((n) => (obs ? obs.observe(n) : n.classList.add('is-visible')));

// Корзина
let cart = load(KEYS.cart, {});
const cartCountEl = document.getElementById('cartCount');
const cartDrawer = document.getElementById('cartDrawer');
const cartBackdrop = document.getElementById('cartBackdrop');
const cartItemsEl = document.getElementById('cartItems');
const cartTotalEl = document.getElementById('cartTotal');
const cartQty = () => Object.values(cart).reduce((s, q) => s + q, 0);

function addToCart(id) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (!item) return;
  cart[id] = (cart[id] || 0) + 1;
  save(KEYS.cart, cart);
  renderCart();
  toast(`Добавлено: ${item.name}`);
}

function changeQty(id, d) {
  if (!cart[id]) return;
  cart[id] += d;
  if (cart[id] <= 0) delete cart[id];
  save(KEYS.cart, cart);
  renderCart();
}

function renderCart() {
  cartCountEl.textContent = String(cartQty());
  cartItemsEl.textContent = '';
  const entries = Object.entries(cart);
  if (!entries.length) {
    cartItemsEl.appendChild(el('p', 'cart-empty', 'Корзина пуста. Выберите позиции в меню.'));
    cartTotalEl.textContent = '0 сом';
    return;
  }
  let total = 0;
  entries.forEach(([idStr, qty]) => {
    const item = MENU_ITEMS.find((m) => m.id === Number(idStr));
    if (!item) return;
    total += item.price * qty;
    const row = el('div', 'cart-item');
    const img = document.createElement('img'); img.src = item.image; img.alt = item.name;
    const info = el('div');
    info.append(el('div', 'cart-item-title', item.name), el('div', 'cart-item-sub', `${item.volume} · ${item.price} сом`));
    const qtyRow = el('div', 'cart-qty-row');
    const ctrl = el('div', 'qty-ctrl');
    const minus = el('button', 'qty-btn', '−'); minus.type = 'button'; minus.addEventListener('click', () => changeQty(item.id, -1));
    const plus = el('button', 'qty-btn', '+'); plus.type = 'button'; plus.addEventListener('click', () => changeQty(item.id, 1));
    ctrl.append(minus, el('span', '', String(qty)), plus);
    qtyRow.append(ctrl, el('strong', '', `${item.price * qty} сом`));
    info.appendChild(qtyRow);
    row.append(img, info);
    cartItemsEl.appendChild(row);
  });
  cartTotalEl.textContent = `${total} сом`;
}

function toggleCart(open) {
  cartDrawer.classList.toggle('is-open', open);
  cartBackdrop.classList.toggle('is-open', open);
  cartDrawer.setAttribute('aria-hidden', String(!open));
  document.body.classList.toggle('no-scroll', open);
}
document.getElementById('cartOpenBtn').addEventListener('click', () => toggleCart(true));
document.getElementById('cartCloseBtn').addEventListener('click', () => toggleCart(false));
cartBackdrop.addEventListener('click', () => toggleCart(false));
document.getElementById('clearCartBtn').addEventListener('click', () => { cart = {}; save(KEYS.cart, cart); renderCart(); toast('Корзина очищена'); });
document.getElementById('checkoutBtn').addEventListener('click', () => {
  if (!cartQty()) return toast('Сначала добавьте позиции в корзину');
  cart = {}; save(KEYS.cart, cart); renderCart(); toggleCart(false);
  toast('Заказ принят (демо)! Ждём вас на ул. Ленина 55.');
});
renderCart();

// Меню и модальное окно дегустации
const menuGrid = document.getElementById('menuGrid');
const filterBar = document.getElementById('filterBar');
let activeCategory = 'Все';
let activeModalId = null;

function renderMenu() {
  menuGrid.textContent = '';
  const list = activeCategory === 'Все' ? MENU_ITEMS : MENU_ITEMS.filter((i) => i.category === activeCategory);
  list.forEach((item) => {
    const card = el('article', 'menu-card');
    const media = el('div', 'menu-media');
    media.addEventListener('click', () => openModal(item.id));
    const img = document.createElement('img'); img.src = item.image; img.alt = item.name; img.loading = 'lazy';
    media.append(img, el('span', 'badge-pill', item.badge));
    const body = el('div', 'menu-body');
    const meta = el('div', 'menu-meta-top');
    meta.append(el('span', '', `${item.category} · ${item.volume}`), el('span', '', `★ ${item.rating.toFixed(1)}`));
    const title = el('button', 'menu-title-btn', item.name); title.type = 'button'; title.addEventListener('click', () => openModal(item.id));
    const foot = el('div', 'menu-foot');
    const actions = el('div', 'menu-actions');
    const tasteBtn = el('button', 'text-link', 'Вкус'); tasteBtn.type = 'button'; tasteBtn.addEventListener('click', () => openModal(item.id));
    const addBtn = el('button', 'btn-icon-round', '+'); addBtn.type = 'button'; addBtn.setAttribute('aria-label', `Добавить ${item.name}`); addBtn.addEventListener('click', () => addToCart(item.id));
    actions.append(tasteBtn, addBtn);
    foot.append(el('span', 'price-serif', `${item.price} сом`), actions);
    body.append(meta, title, el('p', 'menu-desc', item.shortDesc), foot);
    card.append(media, body);
    menuGrid.appendChild(card);
  });
}

filterBar.querySelectorAll('.filter-pill').forEach((pill) => pill.addEventListener('click', () => {
  activeCategory = pill.dataset.category || 'Все';
  filterBar.querySelectorAll('.filter-pill').forEach((b) => {
    const active = b === pill; b.classList.toggle('is-active', active); b.setAttribute('aria-selected', String(active));
  });
  renderMenu();
}));
renderMenu();

const detailModal = document.getElementById('detailModal');
const modalBars = document.getElementById('modalBars');

function openModal(id) {
  const item = MENU_ITEMS.find((m) => m.id === id);
  if (!item) return;
  activeModalId = id;
  document.getElementById('modalImage').src = item.image;
  document.getElementById('modalImage').alt = item.name;
  document.getElementById('modalBadge').textContent = item.badge;
  document.getElementById('modalOrigin').textContent = item.origin;
  document.getElementById('modalTitle').textContent = item.name;
  document.getElementById('modalDesc').textContent = item.description;
  document.getElementById('modalVolume').textContent = item.volume;
  document.getElementById('modalPrep').textContent = item.prepTime;
  document.getElementById('modalRating').textContent = `★ ${item.rating.toFixed(1)}`;
  document.getElementById('modalComp').textContent = item.composition;
  document.getElementById('modalPrice').textContent = `${item.price} сом`;
  const notes = document.getElementById('modalNotes'); notes.textContent = '';
  item.tastingNotes.forEach((n) => notes.appendChild(el('span', 'note-chip', n)));
  modalBars.textContent = '';
  [['Крепость', item.metrics.strength], ['Сладость', item.metrics.sweetness], ['Кислотность', item.metrics.acidity], ['Плотность', item.metrics.body]].forEach(([label, val]) => {
    const row = el('div', 'taste-row');
    const track = el('div', 'taste-track');
    const fill = el('div', 'taste-fill'); fill.dataset.target = String(val);
    track.appendChild(fill);
    row.append(el('span', '', label), track, el('span', '', `${val}%`));
    modalBars.appendChild(row);
  });
  detailModal.classList.add('is-open');
  detailModal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('no-scroll');
  requestAnimationFrame(() => modalBars.querySelectorAll('.taste-fill').forEach((f) => { f.style.width = `${f.dataset.target}%`; }));
}
const closeModal = () => { detailModal.classList.remove('is-open'); detailModal.setAttribute('aria-hidden', 'true'); document.body.classList.remove('no-scroll'); };
document.getElementById('modalCloseBtn').addEventListener('click', closeModal);
detailModal.addEventListener('click', (e) => { if (e.target === detailModal) closeModal(); });
document.getElementById('modalAddBtn').addEventListener('click', () => { if (activeModalId !== null) addToCart(activeModalId); });
document.querySelectorAll('[data-quick-open]').forEach((b) => b.addEventListener('click', () => openModal(Number(b.dataset.quickOpen))));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); toggleCart(false); } });

// Карта лояльности
const stampGrid = document.getElementById('stampGrid');
const loyaltyStatus = document.getElementById('loyaltyStatus');
const loyaltyGiftTag = document.getElementById('loyaltyGiftTag');
let stamps = load(KEYS.stamps, 2);

function renderStamps() {
  stampGrid.textContent = '';
  for (let i = 1; i <= 6; i += 1) {
    const slot = el('button', `stamp-slot${i <= stamps ? ' is-stamped' : ''}`);
    slot.type = 'button'; slot.setAttribute('aria-label', `Печать ${i} из 6`);
    if (i <= stamps) slot.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 13l4 4L19 7"/></svg>';
    else slot.textContent = String(i);
    slot.addEventListener('click', () => {
      stamps = i === stamps ? i - 1 : i; save(KEYS.stamps, stamps); renderStamps();
      if (stamps === 6) toast('Поздравляем! Ваша 6-я чашка в подарок.');
    });
    stampGrid.appendChild(slot);
  }
  loyaltyStatus.textContent = stamps === 6 ? 'Карта заполнена — напиток в подарок!' : `Собрано ${stamps} из 6 печатей`;
  loyaltyGiftTag.textContent = stamps === 6 ? 'Готово к выдаче' : 'Бесплатный напиток';
}
document.getElementById('loyaltyResetBtn').addEventListener('click', () => { stamps = 0; save(KEYS.stamps, stamps); renderStamps(); });
renderStamps();

// Бронирование столика
let selectedTime = '13:00';
const timePills = document.getElementById('timePills');
const bookDate = document.getElementById('bookDate');
if (bookDate) bookDate.value = new Date().toISOString().split('T')[0];
timePills.querySelectorAll('.time-pill').forEach((p) => p.addEventListener('click', () => {
  selectedTime = p.dataset.time || '13:00';
  timePills.querySelectorAll('.time-pill').forEach((b) => b.classList.toggle('is-active', b === p));
}));
document.getElementById('bookingForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('bookName').value.trim();
  const phone = document.getElementById('bookPhone').value.trim();
  const date = bookDate.value;
  const guests = document.getElementById('bookGuests').value;
  const msg = document.getElementById('bookingMessage');
  if (name.length < 2 || phone.length < 7 || !date) { msg.textContent = 'Проверьте имя, телефон и дату.'; return; }
  msg.textContent = `Бронь принята (демо): ${name}, ${date} в ${selectedTime}, гостей: ${guests}.`;
  toast('Столик забронирован!');
  e.target.reset(); bookDate.value = date;
});

// Отзывы
const reviewsGrid = document.getElementById('reviewsGrid');
let reviews = load(KEYS.reviews, DEFAULT_REVIEWS);
const plural = (n) => (n % 10 === 1 && n % 100 !== 11 ? `${n} отзыв` : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 12 || n % 100 > 14) ? `${n} отзыва` : `${n} отзывов`);

function renderReviews() {
  reviewsGrid.textContent = '';
  const avg = reviews.length ? reviews.reduce((s, r) => s + Number(r.rating), 0) / reviews.length : 5;
  document.getElementById('avgRating').textContent = avg.toFixed(1);
  document.getElementById('heroRatingValue').textContent = avg.toFixed(1);
  document.getElementById('avgStars').textContent = '★'.repeat(Math.round(avg)) + '☆'.repeat(5 - Math.round(avg));
  document.getElementById('reviewsCount').textContent = plural(reviews.length);
  reviews.forEach((r) => {
    const card = el('article', 'review-card');
    const top = el('div', 'review-card-top');
    top.append(el('span', 'review-stars', '★'.repeat(r.rating) + '☆'.repeat(5 - r.rating)), el('span', 'review-drink', r.drink || 'Гость MOKO'));
    const author = el('div', 'review-author');
    author.append(el('strong', '', r.name), document.createTextNode(' · гость кофейни'));
    card.append(top, el('p', '', `«${r.text}»`), author);
    reviewsGrid.appendChild(card);
  });
}

document.getElementById('reviewForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('revName').value.trim();
  const drink = document.getElementById('revDrink').value.trim() || 'Кофе MOKO';
  const rating = Number(document.getElementById('revRating').value);
  const text = document.getElementById('revText').value.trim();
  const msg = document.getElementById('reviewMessage');
  if (name.length < 2 || text.length < 6) { msg.textContent = 'Укажите имя и текст отзыва (от 6 символов).'; return; }
  reviews.unshift({ name, drink, rating, text });
  save(KEYS.reviews, reviews); renderReviews(); e.target.reset();
  msg.textContent = 'Спасибо! Ваш отзыв опубликован.';
  toast('Отзыв добавлен в ленту');
});
renderReviews();

// Подписка
document.getElementById('subscribeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('subscribeEmail').value.trim();
  const msg = document.getElementById('subscribeMessage');
  if (!email || !email.includes('@')) { msg.textContent = 'Введите корректный e-mail.'; return; }
  msg.textContent = 'Спасибо за подписку на новости MOKO!';
  toast('Подписка оформлена'); e.target.reset();
});