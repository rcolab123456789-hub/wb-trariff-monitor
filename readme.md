# Мониторинг тарифов WB

## Описание

Опрашивает WB о тарифах (Тарифы для коробов) с заданным интервалом и сохраняет данные в базе, 
таже передает актуальные данные в гугл таблицы (по id заданных таблиц).

Есть начальный список гугл таблиц, который модет изменяться.

## Что необходимо

Для использования гугл таблиц нужен сервесный аккаунт и файл (emailcredentials.json) с его данными 
(пример создания сервесного аккаунта: https://habr.com/ru/articles/488756/);

Для доступа к WB API нужен ключ, который должен быть указан в файле .env (WB_KEY пример в example.env).

## Команды:

Список гугл таблиц:
```bash
npm run manage-sheet get
```

Добавить гугл таблицу в список:
```bash
npm run manage-sheet add \<id\>
```

Удалить гугл таблицу из списка:
```bash
npm run manage-sheet add \<id\>
```

Отобразить данные в гугл таблицу по дате:
```bash
npm run view-by-date \<id\> \<date\>
```

Запуск базы данных:
```bash
docker compose up -d --build postgres
```

Для выполнения миграций и сидов не из контейнера:
```bash
npm run knex:dev migrate latest
```

```bash
npm run knex:dev seed run
```
Также можно использовать и остальные команды (`migrate make <name>`,`migrate up`, `migrate down` и т.д.)

Для запуска приложения в режиме разработки:
```bash
npm run dev
```

Запуск проверки самого приложения:
```bash
docker compose up -d --build app
```

Для финальной проверки:
```bash
docker compose down --rmi local --volumes
docker compose up --build
```
