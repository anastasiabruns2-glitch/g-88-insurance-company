## 📘 Урок 05. TypeORM and Repositories

В этом конспекте ты познакомишься с TypeORM, поймёшь, зачем нужны ORM-технологии, и научишься создавать таблицы и репозитории в NestJS-приложении.

---

# 🧠 1. Проблема работы с SQL вручную

Ранее запросы к БД писались вручную:

```sql id="orm1"
SELECT * FROM users;
```

---

👉 Но в больших проектах это создаёт проблемы:

* много SQL-кода
* сложно поддерживать
* сложно связывать с TypeScript-кодом

---

# 🎯 2. Что такое ORM

**ORM (Object Relational Mapping)** — технология, которая связывает:

```text id="orm2"
TypeScript classes
        ↕
Database tables
```

---

👉 ORM позволяет работать с БД через объекты и классы

---

# ⚙️ 3. Что такое TypeORM

TypeORM — ORM для TypeScript и JavaScript.

---

## 📌 Основные возможности:

* создание таблиц
* работа с данными
* репозитории
* связи между сущностями

---

👉 TypeORM автоматически связывает классы и таблицы

---

# 📦 4. Установка TypeORM

---

## 🔹 Команда:

```bash id="orm3"
npm install @nestjs/typeorm typeorm pg
```

---

## 📌 Здесь:

* `typeorm` → ORM
* `pg` → драйвер PostgreSQL

---

---

# ⚙️ 5. Подключение TypeORM

---

## 📦 app.module.ts

```typescript id="orm4"
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: "postgres",
      host: "localhost",
      port: 5432,
      username: "postgres",
      password: "secret",
      database: "test",
      autoLoadEntities: true,
      synchronize: true
    })
  ]
})
export class AppModule {
}
```

---

---

# 🧠 6. Что делает synchronize

```typescript id="orm5"
synchronize: true
```

---

👉 TypeORM автоматически создаёт таблицы

---

⚠️ В учебных проектах удобно
⚠️ В реальных production-проектах используется осторожно

---

# 🧱 7. Что такое Entity в TypeORM

Entity — класс, который связан с таблицей БД.

---

## 📦 Пример:

```typescript id="orm6"
import { Entity } from "typeorm";

@Entity()
export class Product {
}
```

---

👉 `@Entity()` делает класс таблицей

---

# 📄 8. Поля таблицы

---

## 📦 Пример:

```typescript id="orm7"
import {
  Column,
  Entity,
  PrimaryGeneratedColumn
} from "typeorm";

@Entity()
export class Product {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  price: number;

}
```

---

---

# 🧠 9. Что создаст TypeORM

---

## 📊 Таблица:

```text id="orm8"
products

| id | title | price |
```

---

👉 Таблица создаётся автоматически

---

# 🗄️ 10. Что такое Repository

**Repository** — объект для работы с таблицей.

---

## 📌 Репозиторий умеет:

* сохранять
* искать
* удалять данные

---

👉 Это слой доступа к данным

---

---

# ⚙️ 11. Подключение Entity к модулю

---

## 📦 products.module.ts

```typescript id="orm9"
import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Product } from "./product.entity";

@Module({
  imports: [
    TypeOrmModule.forFeature([Product])
  ]
})
export class ProductsModule {
}
```

---

---

# 🧠 12. Внедрение Repository

---

## 📦 products.service.ts

```typescript id="orm10"
import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Product } from "./product.entity";

@Injectable()
export class ProductsService {

  constructor(
    @InjectRepository(Product)
    private readonly productsRepository: Repository<Product>
  ) {
  }

}
```

---

👉 Получаем доступ к таблице

---

# ➕ 13. Сохранение данных

---

## 📦 Пример:

```typescript id="orm11"
const product = new Product();

product.title = "Phone";
product.price = 300;

await this.productsRepository.save(product);
```

---

---

# 🔍 14. Получение данных

---

## 📦 Найти всё:

```typescript id="orm12"
return this.productsRepository.find();
```

---

---

## 📦 Найти по id:

```typescript id="orm13"
return this.productsRepository.findOneBy({
  id: 1
});
```

---

---

# ❌ 15. Удаление данных

---

## 📦 Пример:

```typescript id="orm14"
await this.productsRepository.delete(1);
```

---

---

# 🔄 16. Полный поток работы

---

## 📊 Схема:

```text id="orm15"
Controller
   ↓
Service
   ↓
Repository
   ↓
Database
```

---

👉 Repository работает с БД

---

# 🔗 17. Связь с предыдущими темами

---

## 📌 Domain entities

→ стали Entity

---

## 📌 REST controllers

→ вызывают сервисы

---

## 📌 SQL

→ теперь скрыт за ORM

---

## 📌 Layer architecture

→ repository = data layer

---

---

# 🧪 18. Практический пример

---

## 📦 product.entity.ts

```typescript id="orm16"
import {
  Column,
  Entity,
  PrimaryGeneratedColumn
} from "typeorm";

@Entity()
export class Product {

  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  title: string;

  @Column()
  price: number;

}
```

---

---

## 📦 products.service.ts

```typescript id="orm17"
async getAllProducts() {
  return this.productsRepository.find();
}
```

---

---

# ⚠️ 19. Частые ошибки

## ❌ Забыли @Entity()

---

---

## ❌ Entity не подключена в module

---

---

## ❌ Неправильное подключение Repository

---

---

## ❌ synchronize не работает из-за ошибок Entity

---

---

# 🧠 Важные выводы

* ORM связывает классы и таблицы
* TypeORM автоматизирует работу с БД
* Entity = таблица
* Repository = доступ к данным
* таблицы создаются автоматически
* NestJS хорошо интегрируется с TypeORM

---
