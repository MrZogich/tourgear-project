# TourGear — туристическое снаряжение

Учебный REST API торговой фирмы: группы товаров, товары, списки цен и продажи. Хранит историю продаж и цены на каждую дату.

## Схема БД
```mermaid
erDiagram
  goodsgroups |o--o{ goodsgroups : "включает"
  goodsgroups ||--o{ goods : "содержит"
  pricelists ||--o{ pricelistgoods : "содержит"
  goods ||--o{ pricelistgoods : "указан в"
  pricelists ||--o{ purchases : "используется в"
  purchases ||--o{ purchasegoods : "включает"
  goods ||--o{ purchasegoods : "продается в"
```

## Установка
Нужны Git и Docker.
```
git clone https://github.com/MrZogich/tourgear-project.git
cd tourgear-project
cp .env.example .env
docker compose up -d --build
```

## Использование
- Swagger: http://localhost:6868/api-docs
- Пример: `GET http://localhost:6868/api/goods/paged?page=1&size=5`

```
curl -X POST http://localhost:6868/api/goodsgroups -H "Content-Type: application/json" -d '{"name":"Палатки"}'
```

## Технологии
Node.js 18, Express, Sequelize, PostgreSQL 15, Docker Compose, Swagger.

## Вклад
Создайте fork, отдельную ветку и pull request.

## Документация
Описание API доступно в Swagger по адресу `/api-docs`.

## Лицензия
Учебный проект, лицензия не назначена.

## Контакты
Александр Корниенко, гр. И-3-25, GitHub: [MrZogich](https://github.com/MrZogich).

## Благодарности
Express, Sequelize, Swagger UI, PostgreSQL.
