# Проект по основам проектирования баз данных
## Магазин конфет "Candyland"
## Сотрудник
Менеджер заказов, его задача оформлять в базу данных заказы и поставки, добавлять новые товары, делать разные графики
## Сценарий 
1. Приходит новый заказ из одной или нескольких позиций
2. Менеджер ищет все позиции в бд с товарами, и если хоть одна не подходит(недостаточное количество или полное отсутствие товара в бд), то он полностью отменяет заказ
3. В случае успеха оформляет новую строчку в бд заказов.
4. Убирает из товара то количество, которое заказали из бд товаров
5. Приходит новая поставка
6. Менеджер добавляет в бд товаров то количество, которое пришло в поставке и создаёт строчку поставки в бд поставок
7. Сохраняется и ожидает новых заказов или поставок
## Правила данных
1. В заказе или поставке может быть любое натуральное число INT товаров, не может быть 0 или NULL
2. У каждого заказа может быть только один клиент
3. Товар доступен если у него amount >= того, что указан в заказе
4. У каждого клиента, заказа, поставщика, поставки, товара есть свой уникальный id
5. Заказы и поставки нельзя отменить или сделать возврат после оформления
6. У заказа есть 4 статуса: "Оформлен", "Едет", "Приехал", "Завершён"
7. У поставки есть 4 статуса: "Собирается", "В пути", "Принята", "Расфасована"
## Вопрос
Какие товары покупали чаще всего(в количестве)? С какого товара заработали больше всего(в деньгах)?

# Проект базы данных

## Таблицы 
### 1. products - Каталог всех товаров

Таблица с каталогом всех товаров

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'product_id' | SERIAL | PRIMARY KEY | Айди продукта |
| 'product_name'| VARCHAR | NOT NULL | Названия |
| 'price' | INT | NOT NULL, CHECK (price > 0) | Цена |
| 'amount'| INT| NOT NULL, CHECK (amount >= 0) | Количество |
| 'category'| VARCHAR | без ограничений, можно NULL | Категория |

### 2. clients

Таблица с клиентами

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'client_id' | SERIAL | PRIMARY KEY | Айди клиента |
| 'client_name'| VARCHAR | NOT NULL | Имя и Фамилия |
| 'address' | VARCHAR | NOT NULL| Адрес доставки |
| 'client_phone'| VARCHAR(20), UNIQUE | без ограничений, можно NULL | Номер телефона(без -, + и пробелов) |

### 3. orders

Таблица с заказами

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'order_id' | SERIAL | PRIMARY KEY | Айди заказа |
| 'client_id' | INT | FOREIGN KEY -> clients(client_id), NOT NULL| Айди клиента |
| 'created_at'| TIMESTAMP | NOT NULL | Дата заказа |
| 'status'| VARCHAR | NOT NULL | Статус заказа |

### 4. order_products

Связующая таблица с позициями заказов

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'order_product_id' | SERIAL | PRIMARY KEY | Айди |
| 'order_id' | INT | FOREIGN KEY -> orders(order_id), NOT NULL | Айди заказа |
| 'product_id' | INT | FOREIGN KEY -> products(product_id), NOT NULL| Айди продукта |
| 'order_quantity'| INT | NOT NULL, CHECK(order_quantity > 0) | Количество |
| 'order_price'| INT | NOT NULL CHECK(order_price > 0)| Общая цена |

### 5. suppliers

Таблица с поставщиками

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'supplier_id' | SERIAL | PRIMARY KEY | Айди поставщика |
| 'supplier_name'| VARCHAR | NOT NULL | Название компании |
| 'supplier_phone'| VARCHAR(20), UNIQUE | NOT NULL | Номер телефона(без -, + и пробелов) |

### 6. supplies

Таблица с поставками

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'supply_id' | SERIAL | PRIMARY KEY | Айди поставки |
| 'supplier_id' | INT | FOREIGN KEY -> suppliers(supplier_id), NOT NULL| Айди поставщика |
| 'created_at'| TIMESTAMP | NOT NULL | Дата поставки |
| 'status'| VARCHAR | NOT NULL | Статус поставки |

### 7. supply_products

Связующая таблица с позициями поставок

| Поле | Тип | Ограничения | Описание |
| --- | --- | --- | --- |
| 'supply_product_id' | SERIAL | PRIMARY KEY | Айди |
| 'supply_id' | INT | FOREIGN KEY -> supplies(supply_id), NOT NULL | Айди поставки |
| 'product_id' | INT | FOREIGN KEY -> products(product_id), NOT NULL| Айди продукта |
| 'supply_quantity'| INT | NOT NULL, CHECK(supply_quantity > 0) | Количество |
| 'supply_r_price'| INT | NOT NULL CHECK(supply_price > 0)| Общая цена |

## Связи между таблицами

* **Связи 1:N (один ко многим):**
* 'clients.client_id' -> 'orders.client_id' (один клиент и много заказов)
* 'suppliers.supplier_id' -> 'supplies.supplier_id' (один поставщик и много поставок)
* **Связи M:N (многие ко многим):**
* 'orders' <-> 'order_products' <-> 'products' (В одном и том же заказе могут быть разные конфеты, и одни и те же конфеты могут встречаться в разных заказах)
* 'supplies' <-> 'supply_products' <-> 'products' (В одной и той же поставке могут быть разные конфеты, и одни и те же конфеты могут быть в разных поставках)

### Пример нормализации

Товары хранятся не в orders, а в order_products, и поэтому нам не нужен список(1НФ) и не нужно повторять один и тот же заказ несколько раз(2НФ)
Товары хранятся не в supplies, а в supply_products, и поэтому нам не нужен список(1НФ) и не нужно повторять одну и ту же поставку несколько раз(2НФ)

## Mermaid

```mermaid

erDiagram
    PRODUCTS ||--o{ ORDER_PRODUCTS : "входит в"
    ORDERS ||--o{ ORDER_PRODUCTS : "содержит"
    CLIENTS ||--o{ ORDERS : "оформляет"
    PRODUCTS ||--o{ SUPPLY_PRODUCTS : "входит в"
    SUPPLIES ||--o{ SUPPLY_PRODUCTS : "содержит"
    SUPPLIERS ||--o{ SUPPLIES : "осуществляет"

    PRODUCTS {
        int product_id PK
        varchar product_name
        int price
        int amount
        varchar category
    }

    CLIENTS {
        int client_id PK
        varchar client_name
        varchar address
        varchar client_phone "UNIQUE"
    }

    ORDERS {
        int order_id PK
        int client_id FK
        timestamp created_at
        varchar status
    }

    ORDER_PRODUCTS {
        int order_product_id PK
        int order_id FK
        int product_id FK
        int order_quantity
        int order_price
    }

    SUPPLIERS {
        int supplier_id PK
        varchar supplier_name
        varchar supplier_phone "UNIQUE"
    }

    SUPPLIES {
        int supply_id PK
        int supplier_id FK
        timestamp created_at
        varchar status
    }

    SUPPLY_PRODUCTS {
        int supply_product_id PK
        int supply_id FK
        int product_id FK
        int supply_quantity
        int supply_price
    }
```
