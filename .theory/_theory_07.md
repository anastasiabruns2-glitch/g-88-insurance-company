## 📘 Урок 07. DTOs, Mappers and Swagger

В этом конспекте ты познакомишься с DTO, мапперами и Swagger, а также поймёшь, как правильно организуется обмен данными в backend-приложении.

---

# 🧠 1. Проблема прямой работы с Entity

Ранее API мог возвращать Entity напрямую.

---

## 📦 Пример:

```typescript id="dto1"
return productEntity;
```

---

👉 Но это создаёт проблемы:

* наружу могут уйти лишние поля
* структура API зависит от БД
* сложно менять архитектуру

---

# 🎯 2. Что такое DTO

**DTO (Data Transfer Object)** — объект для передачи данных между слоями системы.

---

## 📊 Схема:

```text id="dto2"
Client
   ↓
DTO
   ↓
Controller
   ↓
Service
   ↓
Entity
```

---

👉 DTO используется вместо прямой передачи Entity

---

# 🧱 3. Зачем нужны DTO

DTO помогают:

* контролировать структуру API
* скрывать внутренние данные
* разделять API и БД

---

👉 Это важная часть backend-архитектуры

---

# 📄 4. Пример Entity

---

## 📦 product.entity.ts

```typescript id="dto3"
export class Product {

  id: number;

  title: string;

  price: number;

}
```

---

# 📦 5. Пример DTO

---

## 📦 product-response.dto.ts

```typescript id="dto4"
export class ProductResponseDto {

  id: number;

  title: string;

}
```

---

👉 `price` скрыт

---

# 🔄 6. Что такое Mapper

**Mapper** — код, который преобразует:

```text id="dto5"
Entity ↔ DTO
```

---

👉 Mapper отделяет слои друг от друга

---

# ⚙️ 7. Ручной mapper

---

## 📦 product.mapper.ts

```typescript id="dto6"
import { Product } from "./product.entity";
import { ProductResponseDto } from "./product-response.dto";

export class ProductMapper {

  static toResponseDto(
    product: Product
  ): ProductResponseDto {

    return {
      id: product.id,
      title: product.title
    };

  }

}
```

---

---

# 🧠 8. Почему используются ручные mapper'ы

Ручной mapper:

* понятен
* полностью контролируем
* не скрывает логику

---

👉 Особенно полезно для обучения

---

# 🌐 9. Использование DTO в controller

---

## 📦 products.controller.ts

```typescript id="dto7"
@Get()
async getProducts(): Promise<ProductResponseDto[]> {

  const products = await this.productsService.getProducts();

  return products.map(function(product) {
    return ProductMapper.toResponseDto(product);
  });

}
```

---

👉 API возвращает DTO, а не Entity

---

# 📄 10. DTO для входящих данных

---

## 📦 create-product.dto.ts

```typescript id="dto8"
export class CreateProductDto {

  title: string;

  price: number;

}
```

---

👉 DTO может использоваться и для request body

---

# 🧠 11. Что такое Swagger

Swagger — инструмент для документации API.

---

👉 Swagger:

* показывает endpoints
* показывает DTO
* позволяет тестировать API

---

# ⚙️ 12. Установка Swagger

---

## 🔹 Команда:

```bash id="dto9"
npm install @nestjs/swagger swagger-ui-express
```

---

# 🔧 13. Подключение Swagger

---

## 📦 main.ts

```typescript id="dto10"
import { SwaggerModule, DocumentBuilder } from "@nestjs/swagger";

const config = new DocumentBuilder()
  .setTitle("Products API")
  .setDescription("API documentation")
  .setVersion("1.0")
  .build();

const document = SwaggerModule.createDocument(app, config);

SwaggerModule.setup("swagger", app, document);
```

---

---

# ▶️ 14. Swagger UI

После запуска:

```text id="dto11"
http://localhost:3000/swagger
```

---

👉 Откроется UI документации

---

# 📦 15. Проблема отображения DTO

Без дополнительных decorators Swagger может плохо отображать DTO.

---

# 🧠 16. ApiProperty

---

## 📦 Пример:

```typescript id="dto12"
import { ApiProperty } from "@nestjs/swagger";

export class ProductResponseDto {

  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

}
```

---

👉 Swagger начинает понимать структуру DTO

---

# 📄 17. DTO для request body в Swagger

---

## 📦 create-product.dto.ts

```typescript id="dto13"
import { ApiProperty } from "@nestjs/swagger";

export class CreateProductDto {

  @ApiProperty()
  title: string;

  @ApiProperty()
  price: number;

}
```

---

# 🌐 18. Использование DTO в POST endpoint

---

## 📦 products.controller.ts

```typescript id="dto14"
@Post()
createProduct(
  @Body() body: CreateProductDto
) {
  return body;
}
```

---

👉 Swagger покажет структуру body

---

# 🔗 19. Связь с предыдущими темами

---

## 📌 REST Controllers

→ используют DTO

---

## 📌 Services

→ работают с Entity

---

## 📌 TypeORM

→ Entity связаны с БД

---

## 📌 API

→ Swagger документирует API

---

# 🧪 20. Практический пример

---

## 📦 product-response.dto.ts

```typescript id="dto15"
import { ApiProperty } from "@nestjs/swagger";

export class ProductResponseDto {

  @ApiProperty()
  id: number;

  @ApiProperty()
  title: string;

}
```

---

---

## 📦 product.mapper.ts

```typescript id="dto16"
export class ProductMapper {

  static toResponseDto(product: Product) {

    return {
      id: product.id,
      title: product.title
    };

  }

}
```

---

# ⚠️ 21. Частые ошибки

## ❌ Возвращать Entity напрямую

---

---

## ❌ Отсутствие mapper'ов

---

---

## ❌ Не использовать ApiProperty

---

---

## ❌ Смешивать DTO и Entity

---

---

# 🧠 Важные выводы

* DTO используются для передачи данных
* DTO отделяют API от БД
* mapper преобразует Entity ↔ DTO
* Swagger документирует API
* ApiProperty помогает Swagger отображать DTO
* правильная архитектура делает API стабильным

---
