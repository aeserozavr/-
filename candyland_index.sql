-- Делаем кучу данных

INSERT INTO orders (client_id,created_at,status)
SELECT (random() * 19 + 1)::int,
TIMESTAMP '2026-01-01 00:00:00' + (random() * INTERVAL '365 days'),
(ARRAY['Оформлен', 'Едет', 'Приехал', 'Завершён'])[FLOOR(random() * 4 + 1)::int]
FROM generate_series(1,20000);

-- Пускаем анализ, пока что без индексов

ANALYZE orders;

-- проверяем способ скана(тут seq scan)

EXPLAIN ANALYZE
SELECT order_id, client_id, created_at, status
FROM orders
WHERE created_at >= '2026-11-15 00:00:00'
AND created_at < '2026-11-16 00:00:00';

-- делаем индексы

CREATE INDEX idx_orders_created_at ON orders(created_at);

-- второй анализ, уже с индексами

ANALYZE orders;

-- снова проверяем способ (тут уже Bitmap Index Scan)

EXPLAIN ANALYZE
SELECT order_id, client_id, created_at, status
FROM orders
WHERE created_at >= '2026-11-15 00:00:00'
AND created_at < '2026-11-16 00:00:00';

-- сбросить индекс, чтобы проверить seq scan снова

DROP INDEX idx_orders_created_at