Области хранения данных:

- база данных на json-server
- BFF (backend for frontend)
- redux store для хранения состояния приложения

Сущности приложения:

- пользователь: БД (список пользователей), BFF (сессия текущего), redux store (отображение в браузере)
- роль пользователя: БД (список ролей), BFF (использование на клиенте)
- статья: БД (список статей), redux store (отображение в барузере)
- комментарий: БД (список комментариев), redux store (отоюражение в браузере)

Таблицы БД:

- users: id / login / password / registered_at / role_id
- roles: id / name
- posts: id / title / image_url / content / published_at
- comments: id / author_id / post_id / content / published_at

Схема состояния на BFF:

- сессия текущешл пользователя: login / password / role

Схема для redux store (на клиенте):

- user: id / login / roleId
- posts: array of posts: id / title / imageUrl / publishedAt / commentsCount
- post: id / title / imageUrl / content / publishedAt / comments / array of comments: id / author / content / publishedAt
- users: array of user: id / login / registeredAt / role
