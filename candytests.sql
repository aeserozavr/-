-- десять самых недавних заказов с именами клиентов

SELECT client_name, created_at
FROM clients
JOIN orders ON clients.client_id = orders.client_id
ORDER BY created_at DESC
LIMIT 10;

-- продукты из категории шоколад со словом "Шоколадный"

SELECT *
FROM products
WHERE category = 'Шоколад' AND product_name LIKE 'Шоколадный%';

-- Даёт статус продуктам по количеству, добавляет столбец тотал( цена * количество)
-- и заменяет нулл на "Без категории", и ищет продукты с категорией нулл

SELECT product_name,
price, amount,
price * amount AS total,
COALESCE(category, 'Без категории') AS category,
CASE
WHEN amount = 0 THEN 'Вообще нет'
WHEN amount <= 10 THEN 'Мало'
WHEN amount <= 30 THEN 'Нормально'
WHEN amount > 30 THEN 'Много'
END AS amount_status
FROM products
WHERE category IS NULL;