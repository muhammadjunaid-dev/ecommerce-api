# E-commerce API

User registration API (`POST /users`) built with Node.js, Express and PostgreSQL.

## Setup

1. Install Node.js and PostgreSQL
2. Create a database:
   ```
   createdb ecommerce_test
   ```
3. Install dependencies:
   ```
   npm install
   ```
4. (Optional) set the connection string, default is
   `postgres://postgres:postgres@localhost:5432/ecommerce_test`
   ```
   DATABASE_URL=postgres://user:password@localhost:5432/ecommerce_test
   ```

## Run tests

```
npm test
```

The integration test uses a real PostgreSQL database (no mocking) and
deletes its test data after each test.

## API

`POST /users`

Body:
```json
{ "name": "Ali", "email": "ali@example.com", "password": "secret123" }
```

| Status | Meaning |
|---|---|
| 201 | User created |
| 400 | Missing fields |
| 409 | Email already registered |

## CI

GitHub Actions workflow in `.github/workflows/test.yml` runs on every push:
it starts PostgreSQL, runs `npm install` and `npm test`.
