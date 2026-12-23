const clients = [
    { client_id: 1, client_name: 'Анна Соколова' },
    { client_id: 2, client_name: 'Дмитрий Петров' },
    { client_id: 3, client_name: 'Игорь Песков' },
    { client_id: 4, client_name: 'Екатерина Виноградова' },
    { client_id: 5, client_name: 'Юлия Беляева' },
    { client_id: 6, client_name: 'Роман Голубев' },
    { client_id: 7, client_name: 'Дарья Козлова' },
    { client_id: 8, client_name: 'Кирилл Зайцев' },
    { client_id: 9, client_name: 'Алексей Воробьёв' },
    { client_id: 10, client_name: 'Ксения Морозова' },
    { client_id: 11, client_name: 'Ольга Волкова' },
    { client_id: 12, client_name: 'Елена Громова' },
    { client_id: 13, client_name: 'Захар Мельников' },
    { client_id: 14, client_name: 'Анна Фёдорова' },
    { client_id: 15, client_name: 'Руслан Жуков' },
    { client_id: 16, client_name: 'Олег Комаров' },
    { client_id: 17, client_name: 'Диана Кузнецова' },
    { client_id: 18, client_name: 'Виктор Белов' },
    { client_id: 19, client_name: 'Степан Осипов' },
    { client_id: 20, client_name: 'Кристина Орлова' }
]

const products = [
    { product_id: 1, product_name: 'Шоколадное яйцо', category: 'Шоколад', price: 300, amount: 20},
    { product_id: 2, product_name: 'Шоколадное печенье упаковка', category: 'Шоколад', price: 250, amount: 30 },
    { product_id: 3, product_name: 'Шоколадный батончик', category: 'Шоколад', price: 40, amount: 50 },
    { product_id: 4, product_name: 'Молочная шоколадка', category: 'Шоколад', price: 80, amount: 30 },
    { product_id: 5, product_name: 'Белая шоколадка', category: 'Шоколад', price: 80, amount: 13 },
    { product_id: 6, product_name: 'Тёмная шоколадка', category: 'Шоколад', price: 80, amount: 9 },
    { product_id: 7, product_name: 'Шоколадный кекс', category: 'Шоколад', price: 55, amount: 6 },
    { product_id: 8, product_name: 'Японский пудинг', category: 'Желе и мармелад', price: 120, amount: 29 },
    { product_id: 9, product_name: 'Мармеладные мишки', category: 'Желе и мармелад', price: 110, amount: 52 },
    { product_id: 10, product_name: 'Мармеладные червячки', category: 'Желе и мармелад', price: 110, amount: 25 },
    { product_id: 11, product_name: 'Желейные конфеты упаковка', category: 'Желе и мармелад', price: 80, amount: 40 },
    { product_id: 12, product_name: 'Карамельные конфеты упаковка', category: 'Карамель', price: 200, amount: 41 },
    { product_id: 13, product_name: 'Клубничный леденец', category: 'Карамель', price: 15, amount: 100 },
    { product_id: 14, product_name: 'Яблочный леденец', category: 'Карамель', price: 15, amount: 23 },
    { product_id: 15, product_name: 'Апельсиновый леденец', category: 'Карамель', price: 15, amount: 97 },
    { product_id: 16, product_name: 'Карамельный кекс', category: 'Карамель', price: 55, amount: 8 },
    { product_id: 17, product_name: 'Клубничный мармелад упаковка', category: 'Зефир и маршмеллоу', price: 220, amount: 14 },
    { product_id: 18, product_name: 'Ванильный зефир упаковка', category: 'Зефир и маршмеллоу', price: 185, amount: 17 },
    { product_id: 19, product_name: 'Новогодний набор', category: null, price: 1000, amount: 12 },
    { product_id: 20, product_name: 'Набор-сюрприз', category: null, price: 800, amount: 0 }
]

const orders = [{ order_id: 27, client_id: 3, status: 'Оформлен' }];
const orderProducts = [];
const selectedCart = new Map();
selectedCart.set(3,3);
selectedCart.set(10,1);

const catalogBody = document.querySelector('#catalog tbody');
const searchInput = document.querySelector('.search-row');
const clientSelect = document.getElementById('client-select');
const selectedItemsBox = document.querySelector('.selected-items');
const orderTotalEl = document.querySelector('.order-total strong');
const orderForm = document.querySelector('.order-form');
const orderMessage = document.getElementById('order-message');

function getStockBadge(amount) {
    if (amount === 0) return '<span class="badge empty">Вообще нет</span>';
    if (amount <= 10) return '<span class="badge low">Мало</span>';
    if (amount <= 29) return '<span class="badge ok">Нормально</span>';
    return '<span class="badge high">Много</span>';
}

function renderCatalog() {
    const query = searchInput.value.trim().toLowerCase();
    const filtered = products.filter(p => {
        const cat = (p.category || 'Без категории').toLowerCase();
        return p.product_name.toLowerCase().includes(query) || cat.includes(query);
    });

    if (filtered.length === 0) {
        catalogBody.innerHTML = `
            <tr>
                <td colspan="8" style="text-align: center; padding: 16px;">
                    Ничего не найдено по запросу «${searchInput.value}». 
                    <button type="button" id="reset-search-btn" class="reset-btn">Сбросить поиск</button>
                </td>
            </tr>`;
        document.getElementById('reset-search-btn').addEventListener('click', () => {
            searchInput.value = '';
            renderCatalog();
        });
        return;
    }

    catalogBody.innerHTML = filtered.map(p => {
        const isChecked = selectedCart.has(p.product_id) ? 'checked' : '';
        const isDisabled = p.amount === 0 ? 'disabled' : '';
        const totalCost = (p.price * p.amount).toLocaleString('ru-RU');
        return `
            <tr>
                <td><input type="checkbox" data-id="${p.product_id}" ${isChecked} ${isDisabled}></td>
                <td>${p.product_id}</td>
                <td>${p.product_name}</td>
                <td>${p.category || 'Без категории'}</td>
                <td>${p.price.toLocaleString('ru-RU')} ₽</td>
                <td>${p.amount}</td>
                <td>${totalCost} ₽</td>
                <td>${getStockBadge(p.amount)}</td>
            </tr>`;
    }).join('');
}

searchInput.addEventListener('input', renderCatalog);

function renderCart() {
    let totalSum = 0;
    let rowsHtml = '<h3>Выбранные сладости</h3>';

    if (selectedCart.size === 0) {
        rowsHtml += '<p style="font-size: 14px; color: #7a2952;">Отметьте сладости галочкой в каталоге</p>';
    } else {
        selectedCart.forEach((qty, id) => {
            const product = products.find(p => p.product_id === id);
            if (!product) return;
            totalSum += product.price * qty;
            rowsHtml += `
                <div class="selected-row">
                    <span>${product.product_name}</span>
                    <input type="number" value="${qty}" min="1" data-qty-id="${id}" class="qty-input">
                </div>`;
        });
    }

    selectedItemsBox.innerHTML = rowsHtml;
    orderTotalEl.textContent = `${totalSum.toLocaleString('ru-RU')} ₽`;
}

catalogBody.addEventListener('change', (e) => {
    if (e.target.matches('input[type="checkbox"]')) {
        const id = Number(e.target.dataset.id);
        if (e.target.checked) {
            selectedCart.set(id, 1);
        } else {
            selectedCart.delete(id);
        }
        renderCart();
    }
});

selectedItemsBox.addEventListener('input', (e) => {
    if (e.target.matches('.qty-input')) {
        const id = Number(e.target.dataset.qtyId);
        const val = Number(e.target.value);
        selectedCart.set(id, val);
        renderCart();
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();
    orderMessage.innerHTML = '';

    const clientId = Number(clientSelect.value);
    if (!clientId) {
        orderMessage.innerHTML = '<div class="msg-error">❗ Ошибка: выберите клиента из списка.</div>';
        return;
    }

    if (selectedCart.size === 0) {
        orderMessage.innerHTML = '<div class="msg-error">❗ Ошибка: выберите хотя бы одну сладость из каталога.</div>';
        return;
    }

    for (const [id, qty] of selectedCart.entries()) {
        const product = products.find(p => p.product_id === id);
        if (!product || qty <= 0) {
            orderMessage.innerHTML = `<div class="msg-error">❗ Количество для «${product.product_name}» должно быть больше 0.</div>`;
            return;
        }
        if (qty > product.amount) {
            orderMessage.innerHTML = `<div class="msg-error">❗ Недостаточно товара «${product.product_name}» на складе (доступно: ${product.amount} шт.).</div>`;
            return;
        }
    }

    const newOrderId = orders.length > 0 ? Math.max(...orders.map(o => o.order_id)) + 1 : 1;
    const client = clients.find(c => c.client_id === clientId);
    let finalSum = 0;
    const boughtList = [];

    orders.push({ order_id: newOrderId, client_id: clientId, status: 'Оформлен' });

    selectedCart.forEach((qty, id) => {
        const product = products.find(p => p.product_id === id);
        product.amount -= qty; 
        finalSum += product.price * qty;

        orderProducts.push({
            order_id: newOrderId,
            product_id: id,
            order_quantity: qty,
            order_price: product.price * qty
        });

        boughtList.push(`<li>№${id} ${product.product_name} — ${qty} шт. (${product.price * qty} ₽)</li>`);
    });

    orderMessage.innerHTML = `
        <div class="msg-success">
            <strong> Заказ №${newOrderId} оформлен</strong> (${client.client_name})
            <ul>${boughtList.join('')}</ul>
            <div>Итоговая сумма: <strong>${finalSum.toLocaleString('ru-RU')} ₽</strong></div>
        </div>`;

    selectedCart.clear();
    renderCatalog();
    renderCart();
});

renderCatalog();
renderCart();