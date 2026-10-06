## 📘 Урок 08 часть 2. Error Handling

В этом конспекте ты познакомишься с обработкой ошибок в NestJS, поймёшь, зачем нужны пользовательские исключения, и научишься делать API более понятным и удобным для пользователя.

---

# 🧠 1. Что такое ошибка

Ошибка — ситуация, когда приложение не может корректно выполнить действие.

---

## 📦 Примеры:

* продукт не найден
* пользователь не имеет доступа
* AI API не отвечает
* запрос содержит неправильные данные

---

👉 Ошибки — нормальная часть любой системы

---

# 🎯 2. Зачем нужна обработка ошибок

Без обработки ошибок:

* приложение может падать
* пользователь получает непонятные сообщения
* сложно понять проблему

---

## ❌ Плохой пример:

```text id="error1"
Internal server error
```

---

👉 Пользователь не понимает, что произошло

---

# 🧠 3. Бизнес-ошибки

Не все ошибки являются техническими.

---

## 📦 Примеры бизнес-ошибок:

* товара нет в наличии
* заказ уже оплачен
* пользователь не может выполнить действие

---

👉 Это ошибки предметной области (domain)

---

# 🌐 4. Почему разработчик должен понимать домен

Без понимания предметной области невозможно:

* правильно обрабатывать ошибки
* давать понятные сообщения
* проектировать API

---

## 📦 Пример:

```text id="error2"
Order already completed
```

---

👉 Это понятная бизнес-ошибка

---

# ⚠️ 5. Проблема обычного throw Error

---

## 📦 Пример:

```typescript id="error3"
throw new Error("Something went wrong");
```

---

👉 Проблемы:

* непонятный тип ошибки
* слишком общее сообщение
* сложно обрабатывать

---

# 🎯 6. Пользовательские эксепшены

NestJS предоставляет специальные exception classes.

---

## 📦 Пример:

```typescript id="error4"
throw new NotFoundException("Product not found");
```

---

👉 Теперь ошибка:

* понятна
* имеет правильный HTTP status

---

# 🧠 7. Почему важен тип ошибки

Разные ситуации → разные ошибки.

---

## 📊 Примеры:

| Ситуация            | Exception           |
| ------------------- | ------------------- |
| объект не найден    | NotFoundException   |
| неправильный запрос | BadRequestException |
| нет доступа         | ForbiddenException  |

---

👉 Тип ошибки влияет на поведение API

---

# 🌐 8. HTTP статус-коды

---

| Код | Значение              |
| --- | --------------------- |
| 400 | Bad Request           |
| 403 | Forbidden             |
| 404 | Not Found             |
| 500 | Internal Server Error |

---

👉 API должно возвращать правильный статус

---

# 📄 9. NotFoundException

---

## 📦 Пример:

```typescript id="error5"
import { NotFoundException } from "@nestjs/common";

throw new NotFoundException(
  "Product not found"
);
```

---

# 📄 10. BadRequestException

---

## 📦 Пример:

```typescript id="error6"
import { BadRequestException } from "@nestjs/common";

throw new BadRequestException(
  "Price must be positive"
);
```

---

# 📄 11. ForbiddenException

---

## 📦 Пример:

```typescript id="error7"
import { ForbiddenException } from "@nestjs/common";

throw new ForbiddenException(
  "Access denied"
);
```

---

# 🧠 12. Почему сообщение ошибки важно

---

## ❌ Плохое сообщение:

```text id="error8"
Error
```

---

---

## ✅ Хорошее сообщение:

```text id="error9"
Product with id 5 was not found
```

---

👉 Сообщение должно помогать понять проблему

---

# 🔄 13. Где обычно выбрасываются ошибки

---

## 📊 Схема:

```text id="error10"
Controller
   ↓
Service ← business exceptions
   ↓
Repository
```

---

👉 Бизнес-ошибки обычно выбрасываются в service

---

# 🧱 14. Пример сервиса

---

## 📦 products.service.ts

```typescript id="error11"
import {
  Injectable,
  NotFoundException
} from "@nestjs/common";

@Injectable()
export class ProductsService {

  getProduct(id: number) {

    const product = null;

    if (!product) {
      throw new NotFoundException(
        "Product not found"
      );
    }

    return product;

  }

}
```

---

# 🌐 15. Что увидит клиент

---

## 📦 Ответ API:

```json id="error12"
{
  "statusCode": 404,
  "message": "Product not found",
  "error": "Not Found"
}
```

---

👉 Намного понятнее

---

# 🤖 16. Ошибки при работе с AI API

---

## 📦 Пример:

```typescript id="error13"
throw new BadRequestException(
  "AI request failed"
);
```

---

👉 Пользователь получает понятную информацию

---

# 🔗 17. Связь с Validation

Validation тоже выбрасывает exceptions.

---

## 📦 Пример:

```text id="error14"
Validation failed
```

---

👉 Validation Pipe автоматически создаёт ошибки

---

# 🧪 18. Практический пример

---

## 📦 products.service.ts

```typescript id="error15"
import {
  BadRequestException,
  Injectable,
  NotFoundException
} from "@nestjs/common";

@Injectable()
export class ProductsService {

  getProduct(id: number) {

    if (id <= 0) {
      throw new BadRequestException(
        "Invalid product id"
      );
    }

    const product = null;

    if (!product) {
      throw new NotFoundException(
        "Product not found"
      );
    }

    return product;

  }

}
```

---

# 🧠 19. Как ошибки влияют на UX

Правильные ошибки:

* помогают пользователю
* уменьшают путаницу
* упрощают поддержку системы

---

👉 Хороший UX — это не только красивый интерфейс

---

# 🔗 20. Связь с предыдущими темами

---

## 📌 Validation

→ ошибки validation

---

## 📌 Services

→ business logic

---

## 📌 REST API

→ HTTP status codes

---

## 📌 DTO

→ корректные входные данные

---

# ⚠️ 21. Частые ошибки

## ❌ Использовать только Error

---

---

## ❌ Непонятные сообщения

---

---

## ❌ Выбрасывать неправильный тип exception

---

---

## ❌ Писать бизнес-ошибки в controller

---

---

# 🧠 Важные выводы

* ошибки — нормальная часть системы
* важно обрабатывать бизнес-сценарии
* пользовательские exceptions делают API понятнее
* правильный HTTP status очень важен
* разработчик должен понимать предметную область
* хорошие сообщения улучшают UX

---
