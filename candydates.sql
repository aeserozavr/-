-- итоги по месяцу (ноябрь 2026)

SELECT 
DATE_TRUNC('month', created_at),
COUNT(*) AS orders_amount
FROM orders
WHERE created_at >= '2026-11-01 00:00:00' AND created_at < '2026-12-01 00:00:00'
GROUP BY DATE_TRUNC('month', created_at)
HAVING COUNT(*) > 0;

-- поиск заказов, которые задержались слишком долго(дольше среднего)

SELECT
order_id,
created_at,
status,
'2026-12-12 00:00:00'::timestamp - created_at AS wait
FROM orders
WHERE status <> 'Завершён' 
AND created_at <= '2026-12-12 00:00:00'
AND ('2026-12-12 00:00:00'::timestamp - created_at) > (
	SELECT AVG('2026-12-12 00:00:00'::timestamp - created_at)
	FROM orders
	WHERE status <> 'Завершён'
	AND created_at <= '2026-12-12 00:00:00'
);

-- Сравнение наборов : какие продукты были в поставках, но не были в заказах?

SELECT DISTINCT product_id
FROM supply_products
EXCEPT
SELECT DISTINCT product_id
FROM order_products