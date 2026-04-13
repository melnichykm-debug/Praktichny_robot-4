# practice-4-native-http

Міні-репозиторій для практичної роботи №4 з теми **"Нативний HTTP у Node.js"**. Проєкт реалізований тільки на вбудованих модулях Node.js без Express та інших фреймворків.

## Запуск

1. Перейдіть у папку проєкту:
   ```bash
   cd practice-4-native-http
   ```
2. Запустіть сервер:
   ```bash
   npm start
   ```
3. Сервер буде доступний за адресою:
   ```
   http://localhost:3000
   ```

## Реалізовані маршрути

- `GET /health` — перевірка стану сервера
- `POST /echo` — повернення отриманого JSON
- `GET /messages/stream` — потокова віддача `data/messages.json`
- `GET /messages` — отримати всі повідомлення
- `GET /messages/:id` — отримати повідомлення за id
- `POST /messages` — створити повідомлення
- `PUT /messages/:id` — оновити повідомлення
- `DELETE /messages/:id` — видалити повідомлення

## Валідація

Для повідомлення перевіряються поля:
- `author` — рядок мінімум 2 символи
- `text` — непорожній рядок

## Приклади curl

### Перевірка сервера
```bash
curl http://localhost:3000/health
```

### Echo JSON
```bash
curl -X POST http://localhost:3000/echo \
  -H "Content-Type: application/json" \
  -d '{"hello":"world"}'
```

### Отримати всі повідомлення
```bash
curl http://localhost:3000/messages
```

### Отримати повідомлення за id
```bash
curl http://localhost:3000/messages/1
```

### Створити повідомлення
```bash
curl -X POST http://localhost:3000/messages \
  -H "Content-Type: application/json" \
  -d '{"author":"Ivan","text":"New message"}'
```

### Оновити повідомлення
```bash
curl -X PUT http://localhost:3000/messages/1 \
  -H "Content-Type: application/json" \
  -d '{"author":"Ivan","text":"Updated message"}'
```

### Видалити повідомлення
```bash
curl -X DELETE http://localhost:3000/messages/1
```
