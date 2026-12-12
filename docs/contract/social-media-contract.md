## 1. Authentication

### POST /api/v1/auth/register

#### Request

```json
{
  "name": "Alex",
  "lastname": "Smith",
  "email": "alex@example.com",
  "password": "S3curePassw0rd!"
}
```

#### Response - 201 Created

```json
{
  "user": {
    "id": "user_123",
    "name": "Alex",
    "lastname": "Smith",
    "email": "alex@example.com",
    "role": "USER",
    "avatarUrl": null,
    "createdAt": "2026-12-12T10:00:00Z"
  }
}
```

### POST /api/v1/auth/login

#### Request

```json
{
  "email": "alex@example.com",
  "password": "S3curePassw0rd!"
}
```

#### Response - 200 OK

```json
{
  "accessToken": "jwt-access-token",
  "refreshToken": "refresh-token",
  "expiresIn": 900,
  "user": {
    "id": "user_123",
    "name": "Alex",
    "lastname": "Smith",
    "email": "alex@example.com",
    "role": "USER",
    "avatarUrl": "https://cdn.example.com/alex.jpg",
    "lastLoginAt": "2026-12-12T10:00:00Z"
  }
}
```

### POST /api/v1/auth/refresh

#### Request

```json
{
  "refreshToken": "refresh-token"
}
```

#### Response - 200 OK

```json
{
  "accessToken": "new-jwt-access-token",
  "expiresIn": 900
}
```

### POST /api/v1/auth/logout

#### Request

```json
{
  "refreshToken": "refresh-token"
}
```

#### Response - 204 No Content

No response body.

| Method | Endpoint              | Role          | Request                                 | Response           | Errors        |
| ------ | --------------------- | ------------- | --------------------------------------- | ------------------ | ------------- |
| POST   | /api/v1/auth/register | Public        | `{ name, lastname, email, password }` | `201 Created`    | 400, 409      |
| POST   | /api/v1/auth/login    | Public        | `{ email, password }`                 | `200 OK`         | 400, 401, 429 |
| POST   | /api/v1/auth/refresh  | Refresh token | `{ refreshToken }`                    | `200 OK`         | 401, 403      |
| POST   | /api/v1/auth/logout   | User          | `{ refreshToken }`                    | `204 No Content` | 401           |

## 2. Users

### GET /api/v1/users/$

#### Request

Path parameter: `userId`

#### Response - 200 OK

```json
{
  "id": "user_123",
  "name": "Alex",
  "lastname": "Smith",
  "biography": "Learning languages and coding",
  "email": "alex@example.com",
  "role": "USER",
  "avatarUrl": "https://cdn.example.com/alex.jpg",
  "createdAt": "2026-01-10T09:00:00Z"
}
```

### PATCH /api/v1/users/me

#### Request

```json
{
  "biography": "Learning languages and coding",
  "avatarUrl": "https://cdn.example.com/new-avatar.jpg"
}
```

#### Response - 200 OK

```json
{
  "id": "user_123",
  "biography": "Learning languages and coding",
  "avatarUrl": "https://cdn.example.com/new-avatar.jpg",
  "updatedAt": "2026-12-12T10:10:00Z"
}
```

### DELETE /api/v1/users/me

#### Request

```json
{
  "password": "S3curePassw0rd!"
}
```

#### Response - 204 No Content

No response body.

### POST /api/v1/users/$/friend-request

#### Request

No body. The `userId` is a path parameter.

#### Response - 201 Created

```json
{
  "requestId": "friend_request_123",
  "senderId": "user_123",
  "receiverId": "user_456",
  "status": "PENDING",
  "createdAt": "2026-12-12T10:15:00Z"
}
```

### DELETE /api/v1/users/$/friend-request

#### Request

No body. The `userId` is a path parameter.

#### Response - 204 No Content

No response body.

| Method | Endpoint                              | Role   | Request                        | Response           | Errors             |
| ------ | ------------------------------------- | ------ | ------------------------------ | ------------------ | ------------------ |
| GET    | /api/v1/users/{userId}                | Public | Path parameter: `userId`     | `200 OK`         | 404                |
| PATCH  | /api/v1/users/me                      | User   | `{ biography?, avatarUrl? }` | `200 OK`         | 400, 401, 413      |
| DELETE | /api/v1/users/me                      | User   | `{ password? }`              | `204 No Content` | 401, 403, 409      |
| POST   | /api/v1/users/{userId}/friend-request | User   | No body                        | `201 Created`    | 400, 401, 404, 409 |
| DELETE | /api/v1/users/{userId}/friend-request | User   | No body                        | `204 No Content` | 401, 404           |

## 3. Feed

### GET /api/v1/feed

#### Request

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "post_123",
      "author": {
        "id": "user_456",
        "name": "Maria",
        "lastname": "Garcia",
        "avatarUrl": "https://cdn.example.com/maria.jpg"
      },
      "description": "Learning Spanish today!",
      "media": [],
      "createdAt": "2026-12-12T10:20:00Z"
    }
  ]
}
```

| Method | Endpoint     | Role | Request | Response   | Errors   |
| ------ | ------------ | ---- | ------- | ---------- | -------- |
| GET    | /api/v1/feed | User |         | `200 OK` | 400, 401 |

## 4. Posts

### POST /api/v1/posts

#### Request

```json
{
  "description": "My first post",
  "media": [],
}
```

#### Response - 201 Created

```json
{
  "id": "post_123",
  "author": {
    "id": "user_123",
    "name": "Alex",
    "lastname": "Smith",
    "avatarUrl": "https://cdn.example.com/alex.jpg"
  },
  "description": "My first post",
  "media": [],
  "createdAt": "2026-12-12T10:25:00Z"
}
```

### GET /api/v1/posts/$

#### Request

Path parameter: `postId`

#### Response - 200 OK

```json
{
  "id": "post_123",
  "author": {
    "id": "user_123",
    "name": "Alex",
    "lastname": "Smith",
    "avatarUrl": "https://cdn.example.com/alex.jpg"
  },
  "description": "My first post",
  "createdAt": "2026-12-12T10:25:00Z",
  "updatedAt": "2026-12-12T10:25:00Z"
}
```

### DELETE /api/v1/posts/$

#### Request

No body. The `postId` is a path parameter.

#### Response - 204 No Content

No response body.

| Method | Endpoint               | Role                    | Request                                 | Response           | Errors             |
| ------ | ---------------------- | ----------------------- | --------------------------------------- | ------------------ | ------------------ |
| POST   | /api/v1/posts          | User                    | `{ content, mediaIds?, visibility? }` | `201 Created`    | 400, 401, 413, 429 |
| GET    | /api/v1/posts/{postId} | Public or User          | Path parameter: `postId`              | `200 OK`         | 403, 404           |
| DELETE | /api/v1/posts/{postId} | Post owner or Moderator | No body                                 | `204 No Content` | 401, 403, 404      |

## 5. Search

### GET /api/v1/search/users

#### Request

```json
{
      "name": "Alex Smith",
      "lastname": "alexsmith",  
}
```

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "user_123",
      "name": "Alex Smith",
      "username": "alexsmith",
      "avatarUrl": "https://cdn.example.com/alex.jpg",
    }
  ]
}
```

### GET /api/v1/search/posts

#### Request

Query parameters: `query`, `limit`

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "post_123",
      "content": "Learning languages every day",
      "authorId": "user_123",
      "createdAt": "2026-12-12T10:25:00Z"
    }
  ]
}
```

| Method | Endpoint             | Role   | Request                      | Response   | Errors   |
| ------ | -------------------- | ------ | ---------------------------- | ---------- | -------- |
| GET    | /api/v1/search/users | Public | `?query=alex&limit=20`     | `200 OK` | 400, 429 |
| GET    | /api/v1/search/posts | Public | `?query=language&limit=20` | `200 OK` | 400, 429 |

## 6. Moderation

### POST /api/v1/reports

#### Request

```json
{
  "targetType": "POST",
  "targetId": "post_123",
  "reason": "HARASSMENT",
  "description": "This post insults another user."
}
```

#### Response - 201 Created

```json
{
  "id": "report_123",
  "targetType": "POST",
  "targetId": "post_123",
  "reason": "HARASSMENT",
  "status": "OPEN",
  "createdAt": "2026-12-12T10:40:00Z"
}
```

### GET /api/v1/moderation/reports/

#### Request

Query parameters: `status`, `cursor`

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "report_123",
      "targetType": "POST",
      "targetId": "post_123",
      "reason": "HARASSMENT",
      "status": "OPEN",
      "reportedByUserId": "user_789",
      "createdAt": "2026-12-12T10:40:00Z"
    }
  ],
  "nextCursor": null,
  "hasMore": false
}
```

### PATCH /api/v1/moderation/reports/$

#### Request

```json
{
  "status": "RESOLVED",
  "note": "Post removed after review"
}
```

#### Response - 200 OK

```json
{
  "id": "report_123",
  "status": "RESOLVED",
  "note": "Post removed after review",
  "resolvedByUserId": "moderator_123",
  "resolvedAt": "2026-12-12T11:00:00Z"
}
```

### POST /api/v1/users/$/block

#### Request

No body. The `userId` is a path parameter.

#### Response - 201 Created

```json
{
  "blockedUserId": "user_456",
  "blockedAt": "2026-12-12T11:10:00Z"
}
```

### DELETE /api/v1/users/$/block

#### Request

No body. The `userId` is a path parameter.

#### Response - 204 No Content

No response body.

| Method | Endpoint                              | Role      | Request                                            | Response           | Errors             |
| ------ | ------------------------------------- | --------- | -------------------------------------------------- | ------------------ | ------------------ |
| POST   | /api/v1/reports                       | User      | `{ targetType, targetId, reason, description? }` | `201 Created`    | 400, 401, 409      |
| GET    | /api/v1/moderation/reports            | Moderator | `?status=OPEN&cursor={cursor}`                   | `200 OK`         | 400, 401, 403      |
| PATCH  | /api/v1/moderation/reports/{reportId} | Moderator | `{ status, note? }`                              | `200 OK`         | 400, 401, 403, 404 |
| POST   | /api/v1/users/{userId}/block          | User      | No body                                            | `201 Created`    | 400, 401, 404, 409 |
| DELETE | /api/v1/users/{userId}/block          | User      | No body                                            | `204 No Content` | 401, 404           |

## 7. Health

### GET /api/v1/health

#### Request

No body.

#### Response - 200 OK

```json
{
  "status": "UP",
  "service": "social-api",
  "timestamp": "2026-12-12T11:15:00Z"
}
```

| Method | Endpoint       | Role               | Request | Response   | Errors |
| ------ | -------------- | ------------------ | ------- | ---------- | ------ |
| GET    | /api/v1/health | Internal or Public | No body | `200 OK` | 503    |
