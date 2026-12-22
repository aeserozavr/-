-- Сценарий А, запускаем полностью сразу

SELECT * FROM orders WHERE order_id = 27;
SELECT * FROM order_products WHERE order_id = 27;

BEGIN;

INSERT INTO orders (client_id, created_at, status) VALUES
(3, '2026-12-13 17:18:19', 'Оформлен');
INSERT INTO order_products (order_id, product_id, order_quantity, order_price) VALUES
(27, 3, 3, 40*3),
(27, 10, 1, 110*1);

COMMIT;

SELECT * FROM orders WHERE order_id = 27;
SELECT * FROM order_products WHERE order_id = 27;

-- Сценарий Б, запускаем по порядку

-- 1 часть (назначаем заказ)

BEGIN;

INSERT INTO orders (client_id, created_at, status) VALUES
(5, '2026-12-13 19:17:18', 'Оформлен');

SELECT * FROM orders WHERE order_id = 28

-- часть 2 (делаем ошибку)

INSERT INTO order_products (order_id, product_id, order_quantity, order_price) VALUES
(28, 888, 999, 777*333);

-- Часть 3 (откатываем)

ROLLBACK;

-- Часть 4(проверяем)

SELECT * FROM orders WHERE order_id = 28;
SELECT * FROM order_products WHERE order_id = 28;