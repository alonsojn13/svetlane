# Contacts Contract

## 1. Contacts

### GET /api/v1/contacts

#### Request

 none (to get all contacts)

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "user_456",
      "name": "Maria Garcia",
      "username": "maria",
      "avatarURL": "https://cdn.example.com/maria.jpg",
    }
  ]
}
```

### POST /api/v1/contacts/$/block

#### Request

Path parameter: `userId`

#### Response - 201 Created

```json
{
  "blockedUserId": "user_456",
  "blockedAt": "2026-12-12T10:15:00Z"
}
```

### DELETE /api/v1/contacts/$/block

#### Request

Path parameter: `userId`

#### Response - 204 No Content

No response body.

| Method | Endpoint                        | Role | Request                   | Response           | Errors             |
| ------ | ------------------------------- | ---- | ------------------------- | ------------------ | ------------------ |
| GET    | /api/v1/contacts                | User | `?query=maria&limit=20` | `200 OK`         | 400, 401, 429      |
| POST   | /api/v1/contacts/{userId}/block | User | No body                   | `201 Created`    | 400, 401, 404, 409 |
| DELETE | /api/v1/contacts/{userId}/block | User | No body                   | `204 No Content` | 401, 404           |

## 2. Notifications

### GET /api/v1/notifications

#### Request

none (to get all contacts)

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "notification_123",
     "author": {
        "id": "user_456",
        "name": "Maria",
        "lastname": "Garcia",
        "avatarUrl": "https://cdn.example.com/maria.jpg"
      },
      "description": "Learning Spanish today!",
    }
  ],
}
```

### DELETE /api/v1/notifications/$

#### Request

Path parameter: `notificationId`

#### Response - 204 No Content

No response body.

| Method | Endpoint                               | Role | Request | Response           | Errors   |
| ------ | -------------------------------------- | ---- | ------- | ------------------ | -------- |
| GET    | /api/v1/notifications                  | User |         | `200 OK`         | 400, 401 |
| DELETE | /api/v1/notifications/{notificationId} | User | No body | `204 No Content` | 401, 404 |

## 3. Chat

### GET /api/v1/chat/$

#### Request

Path parameter: `chatId`

#### Response - 200 OK

```json
{
  "items": [
    {
      "id": "conversation_123",
      "type": "DIRECT",
      "title": "Maria Garcia",
      "imageUrl": "https://cdn.example.com/maria.jpg",
      "lastMessage": {
        "id": "message_789",
        "senderId": "user_456",
        "type": "TEXT",
        "content": "See you tomorrow!",
        "createdAt": "2026-12-12T10:25:00Z"
      },
      "unreadCount": 2,
      "updatedAt": "2026-12-12T10:25:00Z"
    }
  ],
  "nextCursor": null,
  "hasMore": false
}
```

| Method | Endpoint     | Role | Request                       | Response   | Errors   |
| ------ | ------------ | ---- | ----------------------------- | ---------- | -------- |
| GET    | /api/v1/chat | User | `?cursor={cursor}&limit=20` | `200 OK` | 400, 401 |

