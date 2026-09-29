## 📘 Урок 04. REST Controllers and API Testing with Postman

В этом конспекте ты познакомишься с проектированием API, научишься создавать REST-контроллеры в NestJS и тестировать их вручную через Postman.

---

# 🧠 1. Что такое API

**API (Application Programming Interface)** — это интерфейс для взаимодействия программ.

📌 Проще говоря:
API определяет:

* какие запросы можно отправлять
* какие данные можно получать

---

## 📊 Пример:

```text id="rest1"
GET /products
POST /products
```

---

👉 Это «контракт» приложения

---

# 🌐 2. Что такое REST API

**REST** — популярный подход к проектированию API.

---

## 📌 Основная идея:

* URL → ресурс
* HTTP method → действие

---

## 📦 Пример:

| Method | URL       | Действие |
| ------ | --------- | -------- |
| GET    | /products | получить |
| POST   | /products | создать  |

---

---

# 🎯 3. Проектирование API

Перед написанием кода нужно продумать:

* какие ресурсы существуют
* какие действия нужны

---

## 📦 Пример магазина:

```text id="rest2"
GET /products
GET /products/1
POST /products
```

---

👉 API строится вокруг сущностей

---

# 🧱 4. Что такое контроллер

**Контроллер (controller)** — слой, который принимает HTTP-запросы.

---

## 📊 Схема:

```text id="rest3"
Request
   ↓
Controller
   ↓
Service
   ↓
Response
```

---

👉 Контроллер — входная точка API

---

---

# ⚙️ 5. Генерация контроллера

---

## 🔹 Команда:

```bash id="rest4"
nest generate controller products
```

---

---

# 📄 6. Простейший контроллер

---

## 📦 products.controller.ts

```typescript id="rest5"
import { Controller } from "@nestjs/common";

@Controller("products")
export class ProductsController {
}
```

---

👉 `"products"` — часть URL

---

---

# 🔍 7. GET endpoint

---

## 📦 Пример:

```typescript id="rest6"
import { Controller, Get } from "@nestjs/common";

@Controller("products")
export class ProductsController {

  @Get()
  getAllProducts() {
    return ["Phone", "Laptop"];
  }

}
```

---

---

## 📊 URL:

```text id="rest7"
GET /products
```

---

👉 Возвращается массив

---

# 🔎 8. GET по id

---

## 📦 Пример:

```typescript id="rest8"
import { Controller, Get, Param } from "@nestjs/common";

@Controller("products")
export class ProductsController {

  @Get(":id")
  getProductById(
    @Param("id") id: string
  ) {
    return "Product id: " + id;
  }

}
```

---

---

## 📊 URL:

```text id="rest9"
GET /products/5
```

---

---

# ➕ 9. POST endpoint

---

## 📦 Пример:

```typescript id="rest10"
import { Body, Controller, Post } from "@nestjs/common";

@Controller("products")
export class ProductsController {

  @Post()
  createProduct(
    @Body() body: any
  ) {
    return body;
  }

}
```

---

👉 Получаем данные из request body

---

---

# 🧠 10. Что такое decorators

В NestJS используются decorators:

---

| Decorator   | Назначение    |
| ----------- | ------------- |
| @Controller | контроллер    |
| @Get        | GET endpoint  |
| @Post       | POST endpoint |
| @Param      | параметры URL |
| @Body       | body запроса  |

---

---

# ▶️ 11. Запуск приложения

---

## 🔹 Команда:

```bash id="rest11"
npm run start:dev
```

---

👉 сервер запускается на:

```text id="rest12"
http://localhost:3000
```

---

# 🧪 12. Что такое Postman

Postman — инструмент для тестирования API.

---

👉 Позволяет:

* отправлять запросы
* смотреть ответы

---

---

# 🔍 13. Тестирование GET запроса

---

## 📊 Пример:

```text id="rest13"
Method: GET
URL: http://localhost:3000/products
```

---

👉 Нажимаем Send

---

---

# ➕ 14. Тестирование POST запроса

---

## 📊 Настройки:

```text id="rest14"
Method: POST
URL: http://localhost:3000/products
```

---

## 📦 Body:

```json id="rest15"
{
  "title": "Phone",
  "price": 300
}
```

---

👉 Сервер получит JSON

---

---

# 🔄 15. Как работает полный процесс

---

## 📊 Схема:

```text id="rest16"
Postman
   ↓
HTTP Request
   ↓
NestJS Controller
   ↓
Response
```

---

---

# 🔗 16. Связь с предыдущими темами

---

## 📌 NestJS

→ framework

---

## 📌 Controllers

→ API слой

---

## 📌 Domain entities

→ ресурсы API

---

## 📌 REST

→ структура endpoints

---

---

# 🧪 17. Практический пример

```typescript id="rest17"
import {
  Body,
  Controller,
  Get,
  Param,
  Post
} from "@nestjs/common";

@Controller("products")
export class ProductsController {

  @Get()
  getAllProducts() {
    return ["Phone", "Laptop"];
  }

  @Get(":id")
  getProductById(
    @Param("id") id: string
  ) {
    return {
      id: id
    };
  }

  @Post()
  createProduct(
    @Body() body: any
  ) {
    return body;
  }

}
```

---

# ⚠️ 18. Частые ошибки

## ❌ Неправильный URL

---

---

## ❌ Использование неправильного HTTP method

---

---

## ❌ Отсутствие decorators

---

---

## ❌ Неправильный JSON body

---

---

# 🧠 Важные выводы

* API — интерфейс приложения
* REST строится вокруг ресурсов
* контроллер принимает HTTP-запросы
* decorators описывают endpoints
* Postman используется для ручного тестирования API
* API проектируется до реализации

---
