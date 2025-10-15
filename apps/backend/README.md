# Backend

This directory contains the Express + TypeScript backend for the user-profile-manager monorepo.

## API

Base path: `/api/v1`

### POST /api/v1/auth/login

Authenticate a user and receive a JSON Web Token (JWT).

Request body (application/json):

```
{
  "email": "user@example.com",
  "password": "demo" // optional in demo server
}
```

Response 200 (application/json):

```
{
  "token": "<jwt-token>",
  "user": { "id": "<user-id>", "email": "user@example.com", "name": "User Name" }
}
```

Response 401 (invalid credentials):

```
{ "error": "Invalid credentials" }
```

Sample curl:

```
curl -X POST http://localhost:4000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"demo@example.com","password":"demo"}'
```

---

### GET /api/v1/auth/me

Return the currently authenticated user. Requires Authorization header with Bearer token.

Request headers:

```
Authorization: Bearer <jwt-token>
```

Response 200:

```
{ "user": { "id": "<user-id>", "email": "user@example.com", "name": "User Name" } }
```

Response 401 (missing or invalid token):

```
{ "error": "Unauthorized" }
```

Sample curl:

```
curl http://localhost:4000/api/v1/auth/me \
  -H "Authorization: Bearer <jwt-token>"
```

---

### GET /api/v1/profile

Protected endpoint that returns the minimal profile for the authenticated user.

Request headers:

```
Authorization: Bearer <jwt-token>
```

Response 200:

```
{ "profile": { "id": "<user-id>", "name": "User Name", "email": "user@example.com" } }
```

Sample curl:

```
curl http://localhost:4000/api/v1/profile \
  -H "Authorization: Bearer <jwt-token>"
```

---

### PUT /api/v1/profile

Protected endpoint to update and persist the authenticated user's profile.

Request headers:

```
Authorization: Bearer <jwt-token>
Content-Type: application/json
```

Request body (application/json):

```
{
  "name": "New Name",
  "email": "new@example.com"
}
```

Response 200:

```
{ "profile": { "id": "<user-id>", "name": "New Name", "email": "new@example.com" } }
```

Validation errors will return a 400 from the JSON schema/zod parser.

Sample curl:

```
curl -X PUT http://localhost:4000/api/v1/profile \
  -H "Authorization: Bearer <jwt-token>" \
  -H "Content-Type: application/json" \
  -d '{"name":"New Name","email":"new@example.com"}'
```

---

### GET /api/v1/github/repos?username=&page=&per_page=&sort=

Search GitHub repositories for a username. Query params:

- `username` (required)
- `page` (optional, integer, default 1)
- `per_page` (optional, integer 5-100, default 10)
- `sort` (optional, one of `full_name`, `created`, `updated`, `pushed`, default `updated`)

Response 200:

```
{ "repos": [ /* array of repository objects from GitHub API proxy */ ] }
```

If the upstream GitHub service hits a rate limit the endpoint will return 429 with a JSON body describing retry info.

Sample curl:

```
curl "http://localhost:4000/api/v1/github/repos?username=octocat&page=1&per_page=10&sort=updated"
```

---

## Postman collection

See `docs/postman.json` for a minimal Postman collection you can import.
