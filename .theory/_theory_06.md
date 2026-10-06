## 📘 Урок 06. Services and AI Integration

В этом конспекте ты познакомишься с сервисами в backend-архитектуре NestJS и научишься подключать AI API для генерации ответов.

---

# 🧠 1. Что такое сервис (service)

**Сервис (service)** — это слой приложения, содержащий бизнес-логику.

---

## 📊 Схема:

```text id="service1"
Controller
   ↓
Service
   ↓
Repository / API / AI
```

---

👉 Контроллер принимает запрос
👉 Сервис выполняет основную работу

---

# 🎯 2. Зачем нужны сервисы

Без сервисов:

```text id="service2"
Controller → огромный хаотичный код
```

---

С сервисами:

```text id="service3"
Controller → Service → Logic
```

---

👉 Код становится:

* чище
* понятнее
* удобнее для поддержки

---

# ⚙️ 3. Генерация сервиса

---

## 🔹 Команда:

```bash id="service4"
nest generate service ai
```

---

👉 создаётся:

```text id="service5"
ai/
  ai.service.ts
```

---

# 📄 4. Простейший сервис

---

## 📦 ai.service.ts

```typescript id="service6"
import { Injectable } from "@nestjs/common";

@Injectable()
export class AiService {

  getMessage(): string {
    return "Hello from AI service";
  }

}
```

---

👉 `@Injectable()` позволяет NestJS использовать сервис

---

# 🌐 5. Контроллер + сервис

---

## 📦 ai.controller.ts

```typescript id="service7"
import { Controller, Get } from "@nestjs/common";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {

  constructor(
    private readonly aiService: AiService
  ) {
  }

  @Get()
  getMessage() {
    return this.aiService.getMessage();
  }

}
```

---

---

## 📊 Как это работает:

```text id="service8"
Request
   ↓
Controller
   ↓
Service
   ↓
Response
```

---

# 🤖 6. Что такое AI API

**AI API** — интерфейс для взаимодействия с AI-моделью через HTTP-запросы.

---

## 📦 Пример:

```text id="service9"
Application
    ↓
Gemini API
    ↓
AI response
```

---

👉 Программа отправляет запрос AI и получает ответ

---

# ⚙️ 7. Установка HTTP клиента

Для запросов к AI API используем axios.

---

## 🔹 Установка:

```bash id="service10"
npm install axios
```

---

# 🧠 8. Что такое Gemini API

Gemini — AI-модель, доступная через API.

---

👉 Позволяет:

* генерировать текст
* отвечать на вопросы

---

# 🔑 9. API Key

Для работы с AI API нужен ключ доступа.

---

## 📦 Пример:

```text id="service11"
AIza...
```

---

⚠️ API key нельзя публиковать в открытом доступе

---

# 🌐 10. Простейший AI запрос

---

## 📦 ai.service.ts

```typescript id="service12"
import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class AiService {

  async askAI(): Promise<any> {

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
      {
        contents: [
          {
            parts: [
              {
                text: "Hello AI"
              }
            ]
          }
        ]
      }
    );

    return response.data;

  }

}
```

---

👉 Отправляем запрос в AI

---

# 🔄 11. async / await

AI API работает асинхронно.

---

## 📦 Пример:

```typescript id="service13"
async getData() {
}
```

---

👉 `async` означает:

* операция может выполняться не сразу

---

---

## 📦 await

```typescript id="service14"
await axios.post(...)
```

---

👉 ждём ответ от сервера

---

# 🌐 12. Endpoint для AI

---

## 📦 ai.controller.ts

```typescript id="service15"
import { Controller, Get } from "@nestjs/common";
import { AiService } from "./ai.service";

@Controller("ai")
export class AiController {

  constructor(
    private readonly aiService: AiService
  ) {
  }

  @Get()
  async askAI() {
    return this.aiService.askAI();
  }

}
```

---

---

# 🧪 13. Тестирование через Postman

Postman

---

## 📊 Запрос:

```text id="service16"
GET http://localhost:3000/ai
```

---

👉 NestJS отправит запрос в Gemini API

---

# 🔗 14. Связь с предыдущими темами

---

## 📌 REST controllers

→ принимают HTTP запросы

---

## 📌 Services

→ содержат бизнес-логику

---

## 📌 APIs

→ взаимодействие с внешними системами

---

## 📌 TypeORM

→ сервисы могут работать и с БД, и с AI

---

---

# 🧩 15. Полная архитектура

---

## 📊 Схема:

```text id="service17"
Client
   ↓
Controller
   ↓
Service
   ↓
AI API
```

---

👉 Это уже реальная backend-архитектура

---

# 🧪 16. Практический пример

---

## 📦 ai.service.ts

```typescript id="service18"
import { Injectable } from "@nestjs/common";
import axios from "axios";

@Injectable()
export class AiService {

  async generateText(): Promise<any> {

    const response = await axios.post(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=YOUR_API_KEY",
      {
        contents: [
          {
            parts: [
              {
                text: "Tell me about TypeScript"
              }
            ]
          }
        ]
      }
    );

    return response.data;

  }

}
```

---

# ⚠️ 17. Частые ошибки

## ❌ Писать бизнес-логику в controller

---

---

## ❌ Забыть async/await

---

---

## ❌ Неправильный API URL

---

---

## ❌ Публиковать API key

---

---

## ❌ Не использовать сервисы

---

---

# 🧠 Важные выводы

* сервисы содержат бизнес-логику
* контроллеры принимают запросы
* AI API позволяет обращаться к AI-моделям
* axios используется для HTTP-запросов
* async/await нужен для работы с API
* NestJS хорошо подходит для AI backend-приложений

---
