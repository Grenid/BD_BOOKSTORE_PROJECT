# BD_BOOKSTORE_PROJECT (БД «Книжный магазин»)

Информационная система для автоматизации учёта работы книжного магазина: ведение каталога книг, жанров и авторов, регистрация покупателей в программе лояльности и оформление продаж. Бэкенд реализован на Node.js и Express с использованием ORM Sequelize и СУБД PostgreSQL в Docker.

## Инструкции по установке

1. Клонируйте репозиторий:

   ```bash
   git clone https://github.com/Grenid/BD_BOOKSTORE_PROJECT.git
   cd BD_BOOKSTORE_PROJECT
   ```
2. Проверьте переменные окружения в `.env` (при необходимости скопируйте из `bookstore-app/.env.example`).
3. Запустите PostgreSQL и приложение в Docker Compose:

   ```bash
   docker compose up -d --build
   ```

## Использование

Приложение доступно по адресу `http://localhost:6868` (PostgreSQL проброшен на порт `5433`).

Примеры запросов:

```bash
curl -X POST http://localhost:6868/api/genres/ \
  -H "Content-Type: application/json" \
  -d '{"name":"Fantasy","description":"Root genre","baseGenreId":null}'

curl -X GET http://localhost:6868/api/books/1/genrename
```

## Документация

* Интерактивная спецификация OpenAPI 3.0 (Swagger UI): `http://localhost:6868/api-docs/`
* Основные эндпоинты: `/api/genres`, `/api/books`, `/api/books/:id/genrename`, `/api/books/:id/genre`

## Вклад

Учебный проект; предложения и правки оформляются через Pull Request или Issue в репозитории `Grenid/BD_BOOKSTORE_PROJECT`.

## Лицензия

Учебный проект (см. `bookstore-app/package.json`).

## Контактная информация

* Автор: Бойко Игорь, группа И-3-25
* Репозиторий: `https://github.com/Grenid/BD_BOOKSTORE_PROJECT`

## Благодарности

Материалы курса «Базы данных» и документация GitHub Markdown.