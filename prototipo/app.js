const storageKey = 'redpepper-demo-v2';
const catalog = [
  { id: 'RP01', name: 'Salchipapa clásica', category: 'Salchipapas', price: 8, creams: true },
  { id: 'RP02', name: 'Hamburguesa clásica', category: 'Sánguches', price: 8 },
  { id: 'RP03', name: 'Sánguche de pollo', category: 'Sánguches', price: 10 },
  { id: 'RP04', name: 'Salchipapa especial', category: 'Salchipapas', price: 12, creams: true },
  { id: 'RP05', name: 'Chicha morada', category: 'Bebidas', price: 5 },
  { id: 'RP06', name: 'Limonada', category: 'Bebidas', price: 5, soldOut: true }
];

// Keep old drafts readable at their original demo prices.
const legacyProducts = [
  ['P01', 'Pollo a la brasa', 24], ['P02', 'Lomo saltado', 28],
  ['P03', 'Papas fritas', 9], ['P04', 'Ensalada', 8],
  ['P05', 'Chicha morada', 6], ['P06', 'Limonada', 7]
].map(([id, name, price]) => ({ id, name, price }));
const products = new Map([...catalog, ...legacyProducts].map(product => [product.id, product]));
const creams = ['Mayonesa', 'Ají'];
const categories = ['Todas', 'Sánguches', 'Salchipapas', 'Bebidas'];
const demo = new URLSearchParams(location.search).has('demo');
const views = {
  caja: ['Caja', 'Arma el pedido y confirma su envío a cocina.'],
  cocina: ['Cocina', 'Consulta la comanda y márcala lista al terminar.'],
  compras: ['Compras', 'Clasifica el gasto e indica las jornadas de reparto.'],
  reportes: ['Reportes', 'Revisa las ventas confirmadas y su canal de atención.']
};

const byId = id => document.getElementById(id);
const money = amount => 'S/ ' + amount.toFixed(2);
const cleanData = () => ({ cart: [], sales: [], purchases: [], next: 1, category: 'Todas' });
const safe = value => String(value).replace(/[&<>"']/g,
  char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char]);
const describeItems = items => items.map(item => {
  const extra = item.extras?.length ? ' (' + item.extras.join(', ') + ')' : '';
  return item.name + ' × ' + item.qty + extra;
}).join(' · ');

function loadData() {
  try {
    const stored = { ...cleanData(), ...JSON.parse(localStorage.getItem(storageKey) || '{}') };
    stored.cart = stored.cart.filter(item => products.has(item.id));
    if (!categories.includes(stored.category)) stored.category = 'Todas';
    return stored;
  } catch {
    return cleanData();
  }
}

let data = loadData();
if (demo && !data.sales.length && !data.cart.length) {
  data = {
    ...data, next: 2,
    cart: [{ id: 'RP01', qty: 2, extras: ['Ají'] }, { id: 'RP05', qty: 1 }],
    sales: [{
      id: 'RP-0001', date: '2/12/2026', channel: 'Pedido externo',
      items: [{ id: 'RP01', name: 'Salchipapa clásica', price: 8, qty: 1, extras: ['Mayonesa'] }],
      total: 8, status: 'Pendiente'
    }]
  };
}

function saveData() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(data));
  } catch {
    document.querySelector('.foot').textContent = 'El navegador no permite guardar datos. Los cambios duran hasta que cierres la página.';
  }
}

function showView() {
  const requestedView = location.hash.slice(1);
  const name = Object.hasOwn(views, requestedView) ? requestedView : 'caja';
  const [title, subtitle] = views[name];
  byId('view-title').textContent = title;
  byId('view-subtitle').textContent = subtitle;
  document.querySelectorAll('.view').forEach(section => { section.hidden = section.id !== name; });
  document.querySelectorAll('[data-view]').forEach(button => {
    const selected = button.dataset.view === name;
    button.classList.toggle('active', selected);
    if (selected) button.setAttribute('aria-current', 'page');
    else button.removeAttribute('aria-current');
  });
}

function orderItems() {
  return data.cart.map(({ id, qty, extras }) => {
    const { name, price } = products.get(id);
    return { id, name, price, qty, extras: extras || [] };
  });
}

function renderCart() {
  byId('categories').innerHTML = categories.map(category => {
    const selected = data.category === category;
    return '<button class="chip ' + (selected ? 'selected' : '') +
      '" aria-pressed="' + selected + '" data-category="' + category + '">' + category + '</button>';
  }).join('');
  byId('products').innerHTML = catalog
    .filter(product => data.category === 'Todas' || data.category === product.category)
    .map(product => {
      const className = product.soldOut ? 'product soldout' : 'product';
      const detail = product.soldOut ? 'Agotado' : money(product.price);
      return '<button class="' + className + '" data-product="' + product.id + '"' +
        (product.soldOut ? ' disabled' : '') + '><strong>' + product.name +
        '</strong><span>' + detail + '</span></button>';
    }).join('');

  const items = orderItems();
  byId('cart').innerHTML = items.map(item => {
    const extras = products.get(item.id).creams
      ? '<div class="extras" aria-label="Cremas de ' + item.name + '">' +
        creams.map(cream => '<label><input type="checkbox" data-item="' + item.id +
          '" value="' + cream + '"' + (item.extras.includes(cream) ? ' checked' : '') +
          '> ' + cream + '</label>').join('') + '</div>'
      : '';
    return '<div class="row"><div><strong>' + item.name + '</strong><br><small>' +
      money(item.price) + ' por unidad</small>' + extras + '</div>' +
      '<div class="qty"><button aria-label="Quitar uno de ' + item.name + '" data-change="-1" data-item="' + item.id + '">−</button>' +
      '<strong>' + item.qty + '</strong><button aria-label="Agregar uno de ' + item.name +
      '" data-change="1" data-item="' + item.id + '">+</button></div></div>';
  }).join('') || '<p class="empty">Agrega un producto de la carta.</p>';
  byId('cart-total').textContent = money(items.reduce((sum, item) => sum + item.price * item.qty, 0));
  byId('confirm').disabled = !items.length;
}

function renderSales() {
  const sales = [...data.sales].reverse();
  byId('orders').innerHTML = sales.map(sale => {
    const ready = sale.status === 'Listo';
    return '<div class="row"><div><strong>' + safe(sale.id) + '</strong>' +
      '<span class="status ' + (ready ? 'ready' : '') + '">' + safe(sale.status) + '</span><br>' +
      '<small>' + safe(describeItems(sale.items)) + ' · ' + safe(sale.channel) + '</small></div>' +
      '<button class="secondary" data-ready="' + safe(sale.id) + '"' +
      (ready ? ' disabled' : '') + '>Marcar listo</button></div>';
  }).join('') || '<p class="empty">Aún no hay comandas confirmadas.</p>';
  byId('sales-count').textContent = sales.length;
  byId('sales-total').textContent = money(sales.reduce((sum, sale) => sum + sale.total, 0));
  byId('sales-rows').innerHTML = sales.map(sale => '<tr><td>' + safe(sale.id) + '</td><td>' +
    safe(sale.date) + '</td><td>' + safe(sale.channel) + '</td><td>' +
    safe(describeItems(sale.items)) + '</td><td>' + money(sale.total) + '</td></tr>'
  ).join('') || '<tr><td colspan="5">Sin ventas confirmadas.</td></tr>';
}

function purchaseInput() {
  const amountField = byId('amount');
  const weekly = byId('mode').value === 'semanal';
  const amount = Number(amountField.value);
  const days = weekly ? Number(byId('days').value) : 1;
  if (!amountField.value || !amountField.validity.valid || !Number.isInteger(days) || days < 1 || days > 7) return null;
  return {
    amount, days, mode: weekly ? 'semanal' : 'diaria',
    date: byId('purchase-date').value, supplier: byId('supplier').value.trim()
  };
}

function renderPurchases() {
  const weekly = byId('mode').value === 'semanal';
  byId('days-field').hidden = !weekly;
  byId('days-field').style.display = weekly ? '' : 'none';
  const purchase = purchaseInput();
  if (!purchase) {
    byId('allocation').innerHTML = '<p class="empty">Indica un importe y, para compras semanales, entre 1 y 7 jornadas.</p>';
  } else {
    const { amount, days } = purchase;
    const cents = Math.round(amount * 100);
    const base = Math.floor(cents / days);
    const remainder = cents % days;
    const shares = Array.from({ length: days }, (_, index) => money((base + Number(index < remainder)) / 100));
    const label = weekly ? 'Cuotas de ejemplo' : 'Importe en la fecha de compra';
    byId('allocation').innerHTML = '<div class="row"><span>' + label + '</span><strong>' +
      (weekly && !remainder ? days + ' × ' + shares[0] : shares.join(' + ')) +
      '</strong></div><div class="row"><span>Total conservado</span><strong>' + money(amount) + '</strong></div>';
  }
  byId('purchases').innerHTML = [...data.purchases].reverse().map(purchase =>
    '<div class="row"><span>' + safe(purchase.supplier) + '<br><small>' +
    safe(purchase.date) + ' · ' + (purchase.mode === 'semanal' ? 'Semanal' : 'Adicional del día') +
    '</small></span><strong>' + money(purchase.amount) + '</strong></div>'
  ).join('') || '<p class="empty">Sin compras registradas.</p>';
  byId('purchase-total').textContent = money(data.purchases.reduce((sum, purchase) => sum + purchase.amount, 0));
}

document.querySelectorAll('[data-view]').forEach(button => {
  button.addEventListener('click', () => { location.hash = button.dataset.view; });
});
window.addEventListener('hashchange', showView);

byId('categories').addEventListener('click', event => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  data.category = button.dataset.category;
  saveData();
  renderCart();
  byId('categories').querySelector('[aria-pressed="true"]').focus();
});

byId('products').addEventListener('click', event => {
  const button = event.target.closest('[data-product]');
  if (!button || button.disabled) return;
  const item = data.cart.find(line => line.id === button.dataset.product);
  if (item) item.qty += 1;
  else data.cart.push({ id: button.dataset.product, qty: 1, extras: [] });
  saveData();
  renderCart();
  byId('products').querySelector('[data-product="' + button.dataset.product + '"]').focus();
});

byId('cart').addEventListener('click', event => {
  const button = event.target.closest('[data-change]');
  if (!button) return;
  const { item: id, change } = button.dataset;
  const item = data.cart.find(line => line.id === id);
  item.qty += Number(change);
  if (item.qty === 0) data.cart = data.cart.filter(line => line.id !== id);
  saveData();
  renderCart();
  const replacement = byId('cart').querySelector('[data-change="' + change + '"][data-item="' + id + '"]');
  (replacement || byId('products').querySelector('button:not(:disabled)'))?.focus();
});

byId('cart').addEventListener('change', event => {
  const checkbox = event.target.closest('input[data-item]');
  if (!checkbox) return;
  const item = data.cart.find(line => line.id === checkbox.dataset.item);
  item.extras = [...byId('cart').querySelectorAll('input[data-item="' + item.id + '"]:checked')]
    .map(input => input.value);
  saveData();
});

byId('confirm').addEventListener('click', () => {
  const items = orderItems();
  if (!items.length) return;
  const id = 'RP-' + String(data.next++).padStart(4, '0');
  const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const date = new Date().toLocaleString('es-PE', { timeZone: 'America/Lima' });
  data.sales.push({ id, date, items, total, channel: byId('channel').value, status: 'Pendiente' });
  data.cart = [];
  saveData();
  renderCart();
  renderSales();
  byId('sale-message').className = 'notice success';
  byId('sale-message').textContent = id + ' confirmado por ' + money(total) + '. Comanda disponible en Cocina.';
});

byId('orders').addEventListener('click', event => {
  const button = event.target.closest('[data-ready]');
  if (!button || button.disabled) return;
  data.sales.find(sale => sale.id === button.dataset.ready).status = 'Listo';
  saveData();
  renderSales();
});

['amount', 'days', 'mode'].forEach(id => byId(id).addEventListener('input', renderPurchases));
byId('purchase-date').value = demo ? '2026-12-02'
  : new Intl.DateTimeFormat('sv-SE', { timeZone: 'America/Lima' }).format(new Date());
byId('save-purchase').addEventListener('click', () => {
  const purchase = purchaseInput();
  if (!purchase || !purchase.supplier || !purchase.date) {
    byId('purchase-message').textContent = 'Completa proveedor, fecha, importe y jornadas cuando corresponda.';
    return;
  }
  data.purchases.push(purchase);
  saveData();
  renderPurchases();
  byId('purchase-message').textContent = 'Compra de demostración registrada.';
});

byId('reset').addEventListener('click', () => {
  if (!window.confirm('¿Borrar los datos de demostración de este navegador?')) return;
  data = cleanData();
  saveData();
  renderCart();
  renderSales();
  renderPurchases();
  byId('sale-message').className = 'notice';
  byId('sale-message').textContent = 'Registra un pedido externo una vez aceptado por el negocio.';
  byId('purchase-message').textContent = '';
  byId('channel').selectedIndex = 0;
});

showView();
renderCart();
renderSales();
renderPurchases();
