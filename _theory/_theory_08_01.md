## 📘 Урок 08 часть 1. Validation

В этом конспекте ты познакомишься с валидацией данных в NestJS, поймёшь, зачем она нужна, и научишься использовать Validation Pipe и кастомные валидаторы.

---

# 🧠 1. Что такое валидация

**Валидация (validation)** — проверка данных на корректность.

---

## 📦 Примеры:

* строка не должна быть пустой
* число должно быть больше 0
* email должен иметь правильный формат

---

👉 Валидация защищает приложение от неправильных данных

---

# 🎯 2. Зачем нужна валидация

Без валидации:

* в БД могут попасть плохие данные
* логика может ломаться
* появляются ошибки

---

## ❌ Пример:

```json id="validation1"
{
  "title": "",
  "price": -500
}
```

---

👉 Такие данные не должны попадать в систему

---

# 🧱 3. Где происходит валидация

---

## 📊 Схема:

```text id="validation2"
Request
   ↓
Validation Pipe
   ↓
Controller
   ↓
Service
```

---

👉 Проверка выполняется ДО контроллера

---

# ⚙️ 4. Установка библиотек

---

## 🔹 Команда:

```bash id="validation3"
npm install class-validator class-transformer
```

---

# 📄 5. DTO с validation decorators

---

## 📦 create-product.dto.ts

```typescript id="validation4"
import {
  IsNumber,
  IsString,
  Min,
  MinLength
} from "class-validator";

export class CreateProductDto {

  @IsString()
  @MinLength(3)
  title: string;

  @IsNumber()
  @Min(1)
  price: number;

}
```

---

# 🧠 6. Что делают decorators

---

| Decorator  | Назначение           |
| ---------- | -------------------- |
| @IsString  | строка               |
| @IsNumber  | число                |
| @Min       | минимальное значение |
| @MinLength | минимальная длина    |

---

👉 Декораторы описывают правила проверки

---

# ⚙️ 7. Validation Pipe

Validation Pipe запускает проверку DTO.

---

## 📦 main.ts

```typescript id="validation5"
import { ValidationPipe } from "@nestjs/common";

app.useGlobalPipes(
  new ValidationPipe()
);
```

---

👉 Теперь DTO автоматически валидируются

---

# 🌐 8. Использование DTO в controller

---

## 📦 products.controller.ts

```typescript id="validation6"
@Post()
createProduct(
  @Body() body: CreateProductDto
) {
  return body;
}
```

---

👉 Validation Pipe проверит body автоматически

---

# ❌ 9. Что происходит при ошибке

---

## 📦 Пример запроса:

```json id="validation7"
{
  "title": "",
  "price": -10
}
```

---

👉 NestJS вернёт ошибку validation

---

# 🧠 10. Почему Validation Pipe важен

Validation Pipe:

* проверяет данные автоматически
* уменьшает количество ошибок
* не даёт плохим данным попасть в приложение

---

# 🔄 11. Ручные валидаторы

Иногда стандартных decorators недостаточно.

---

## 📦 Пример:

```typescript id="validation8"
function validatePrice(price: number) {

  if (price <= 0) {
    throw new Error("Invalid price");
  }

}
```

---

👉 Это ручная валидация

---

# ⚙️ 12. Кастомные валидаторы

NestJS позволяет создавать собственные decorators.

---

# 🧠 13. ValidatorConstraintInterface

Используется для создания кастомной логики проверки.

---

## 📦 Пример:

```typescript id="validation9"
import {
  ValidatorConstraint,
  ValidatorConstraintInterface
} from "class-validator";

@ValidatorConstraint({ name: "isPositivePrice" })
export class IsPositivePriceConstraint
  implements ValidatorConstraintInterface {

  validate(value: number): boolean {
    return value > 0;
  }

}
```

---

👉 Создали собственный валидатор

---

# 🔧 14. Создание decorator

---

## 📦 is-positive-price.decorator.ts

```typescript id="validation10"
import {
  registerDecorator,
  ValidationOptions
} from "class-validator";

export function IsPositivePrice(
  validationOptions?: ValidationOptions
) {

  return function(
    object: Object,
    propertyName: string
  ) {

    registerDecorator({
      target: object.constructor,
      propertyName: propertyName,
      options: validationOptions,
      validator: IsPositivePriceConstraint
    });

  };

}
```

---

---

# 📄 15. Использование кастомного validator

---

## 📦 create-product.dto.ts

```typescript id="validation11"
@IsPositivePrice()
price: number;
```

---

👉 Теперь используется собственная логика проверки

---

# 🔗 16. Связь со Swagger

Swagger показывает DTO вместе с validation rules.

---

## 📦 Пример:

```typescript id="validation12"
@ApiProperty()
@MinLength(3)
title: string;
```

---

👉 API становится понятнее

---

# 🔗 17. Связь с предыдущими темами

---

## 📌 DTO

→ валидируются

---

## 📌 Controllers

→ получают уже проверенные данные

---

## 📌 Services

→ работают с безопасными данными

---

## 📌 Swagger

→ показывает структуру DTO

---

# 🧪 18. Практический пример

---

## 📦 create-product.dto.ts

```typescript id="validation13"
import {
  IsNumber,
  IsString,
  Min,
  MinLength
} from "class-validator";

export class CreateProductDto {

  @IsString()
  @MinLength(3)
  title: string;

  @IsNumber()
  @Min(1)
  price: number;

}
```

---

---

## 📦 main.ts

```typescript id="validation14"
app.useGlobalPipes(
  new ValidationPipe()
);
```

---

# ⚠️ 19. Частые ошибки

## ❌ Не подключить ValidationPipe

---

---

## ❌ Использовать any вместо DTO

---

---

## ❌ Писать validation в controller

---

---

## ❌ Отсутствие decorators

---

---

# 🧠 Важные выводы

* validation проверяет данные
* Validation Pipe работает до controller
* DTO содержат validation decorators
* class-validator используется для проверки
* можно создавать собственные validators
* validation делает API безопаснее и стабильнее

---
