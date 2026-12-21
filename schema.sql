DROP TABLE IF EXISTS products CASCADE;
DROP TABLE IF EXISTS clients CASCADE;
DROP TABLE IF EXISTS orders CASCADE;
DROP TABLE IF EXISTS order_products CASCADE;
DROP TABLE IF EXISTS suppliers CASCADE;
DROP TABLE IF EXISTS supplies CASCADE;
DROP TABLE IF EXISTS supply_products CASCADE;

CREATE TABLE products (
product_id SERIAL PRIMARY KEY,
product_name VARCHAR NOT NULL,
price INT NOT NULL CHECK(price > 0),
amount INT NOT NULL CHECK(amount >= 0),
category VARCHAR
);

CREATE TABLE clients (
client_id SERIAL PRIMARY KEY,
client_name VARCHAR NOT NULL,
address VARCHAR NOT NULL,
client_phone VARCHAR(20) UNIQUE
);

CREATE TABLE orders (
order_id SERIAL PRIMARY KEY,
client_id INT NOT NULL REFERENCES clients(client_id),
created_at TIMESTAMP NOT NULL,
status VARCHAR CHECK(status IN ('Оформлен', 'Едет', 'Приехал', 'Завершён')) NOT NULL
);

CREATE TABLE order_products (
order_product_id SERIAL PRIMARY KEY,
order_id INT NOT NULL REFERENCES orders(order_id),
product_id INT NOT NULL REFERENCES products(product_id),
order_quantity INT NOT NULL CHECK(order_quantity > 0),
order_price INT NOT NULL CHECK(order_price > 0)
);

CREATE TABLE suppliers (
supplier_id SERIAL PRIMARY KEY,
supplier_name VARCHAR NOT NULL,
supplier_phone VARCHAR(20) NOT NULL UNIQUE
);

CREATE TABLE supplies (
supply_id SERIAL PRIMARY KEY,
supplier_id INT NOT NULL REFERENCES suppliers(supplier_id),
created_at TIMESTAMP NOT NULL,
status VARCHAR CHECK(status IN ('Собирается', 'В пути', 'Принята', 'Расфасована')) NOT NULL
);

CREATE TABLE supply_products (
supply_product_id SERIAL PRIMARY KEY,
supply_id INT NOT NULL REFERENCES supplies(supply_id),
product_id INT NOT NULL REFERENCES products(product_id),
supply_quantity INT NOT NULL CHECK(supply_quantity > 0),
supply_price INT NOT NULL CHECK(supply_price > 0)
);
