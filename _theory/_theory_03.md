## 📘 Урок 03. Database Modeling and Domain Entities

В этом конспекте ты познакомишься с проектированием доменной модели приложения и структуры базы данных.

---

# 🧠 1. Что такое домен (domain)

**Домен** — это предметная область приложения.

📌 Проще говоря:

* что именно делает система
* с какими сущностями она работает

---

## 📦 Примеры доменов:

| Приложение       | Домен                        |
| ---------------- | ---------------------------- |
| интернет-магазин | товары, заказы, пользователи |
| банк             | счета, переводы              |
| школа            | студенты, курсы              |

---

👉 Домен определяет структуру приложения

---

# 🎯 2. Что такое доменная модель

**Доменная модель** — это описание объектов системы и их связей.

---

## 📊 Пример:

```text id="domain1"
User
Order
Product
```

---

👉 Это будущие сущности системы

---

---

# 🧱 3. Что такое entity (сущность)

**Entity** — объект предметной области.

---

## 📦 Пример:

```text id="domain2"
User
- id
- name
- email
```

---

👉 Entity обычно соответствует таблице БД

---

---

# 🧠 4. Проектирование домена

Перед написанием кода нужно понять:

* какие сущности существуют
* какие у них поля
* как они связаны

---

## 📦 Пример интернет-магазина:

```text id="domain3"
User
Product
Order
```

---

---

# 🔗 5. Связи между сущностями

---

## 📊 Пример:

```text id="domain4"
User → Order
Order → Product
```

---

👉 Один пользователь может иметь много заказов

---

---

# 🗄️ 6. Проектирование базы данных

После проектирования домена:

👉 проектируется структура БД

---

## 📦 Пример:

```text id="domain5"
users
products
orders
```

---

---

# 📊 7. Пример структуры таблиц

---

## 📦 users

```text id="domain6"
| id | name |
```

---

---

## 📦 products

```text id="domain7"
| id | title | price |
```

---

---

## 📦 orders

```text id="domain8"
| id | user_id | product_id |
```

---

👉 Это отражение доменной модели

---

# ⚙️ 8. Модули в NestJS

Каждая часть системы обычно хранится в отдельном модуле.

---

## 📦 Пример:

```text id="domain9"
users/
products/
orders/
```

---

👉 Каждый модуль отвечает за свою область

---

---

# 📄 9. Что такое export class

---

## 📦 Пример:

```typescript id="domain10"
export class User {
}
```

---

👉 `export` позволяет использовать класс в других файлах

---

---

# 🧠 10. Создание entity-классов

---

## 📦 user.entity.ts

```typescript id="domain11"
export class User {

  id: number;

  name: string;

}
```

---

---

## 📦 product.entity.ts

```typescript id="domain12"
export class Product {

  id: number;

  title: string;

  price: number;

}
```

---

👉 Пока это просто TypeScript-классы

---

---

# 🎯 11. Что такое enum

**enum** — перечисление фиксированных значений.

---

## 📦 Пример:

```typescript id="domain13"
export enum OrderStatus {
  CREATED,
  PAID,
  COMPLETED
}
```

---

👉 Используется для ограниченного набора состояний

---

---

# 📦 Пример использования enum

```typescript id="domain14"
export class Order {

  id: number;

  status: OrderStatus;

}
```

---

---

# 🧠 12. Почему enum полезен

Без enum:

```typescript id="domain15"
status: "paid"
```

---

👉 легко ошибиться в строке

---

---

С enum:

```typescript id="domain16"
status: OrderStatus.PAID
```

---

👉 безопаснее и понятнее

---

# 🧩 13. Структура проекта

---

## 📊 Пример:

```text id="domain17"
src/
  users/
    user.entity.ts

  products/
    product.entity.ts

  orders/
    order.entity.ts
    order-status.enum.ts
```

---

👉 Проект разделён по доменам

---

# 🔄 14. Как всё связано

---

## 📊 Схема:

```text id="domain18"
Domain
   ↓
Entities
   ↓
Database structure
```

---

👉 Сначала проектируется домен, потом БД

---

# 🔗 15. Связь с предыдущими темами

---

## 📌 SQL и БД

→ структура таблиц

---

## 📌 NestJS modules

→ разделение системы

---

## 📌 TypeScript classes

→ сущности

---

## 📌 enum

→ фиксированные значения

---

---

# 🧪 16. Практический пример

---

## 📦 order-status.enum.ts

```typescript id="domain19"
export enum OrderStatus {

  CREATED,
  PAID,
  COMPLETED

}
```

---

---

## 📦 order.entity.ts

```typescript id="domain20"
import { OrderStatus } from "./order-status.enum";

export class Order {

  id: number;

  userId: number;

  productId: number;

  status: OrderStatus;

}
```

---

---

# ⚠️ 17. Частые ошибки

## ❌ Начинать с БД, а не с домена

---

---

## ❌ Смешивать разные сущности

---

---

## ❌ Использовать строки вместо enum

---

---

## ❌ Отсутствие структуры модулей

---

---

# 🧠 Важные выводы

* домен — предметная область системы
* entity — объект домена
* БД проектируется на основе домена
* модули разделяют систему
* `export class` экспортирует классы
* `export enum` создаёт фиксированный набор значений
* правильная структура упрощает разработку

---
