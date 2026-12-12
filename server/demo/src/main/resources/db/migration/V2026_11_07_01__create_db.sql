/*
CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(30) NOT NULL,
    lastname VARCHAR(30) NOT NULL,
    biography VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password_hash VARCHAR(300) NOT NULL,
    role VARCHAR(30) NOT NULL,
    avatar_url VARCHAR(500) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,
    last_login_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


CREATE TABLE posts (
    id BIGINT NOT NULL AUTO_INCREMENT PRIMARY KEY,
    user_id BIGINT NOT NULL,
    title VARCHAR(50) NOT NULL,
    description VARCHAR(200) NOT NULL,
    photo_url VARCHAR(50) NOT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE
) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;
  */



CREATE DATABASE IF NOT EXISTS svetlane
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE svetlane;


-- =========================================================
-- USERS - AUTH
-- =========================================================

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(30) NOT NULL,

    lastname VARCHAR(30) NOT NULL,

    username VARCHAR(30) NULL UNIQUE,

    biography VARCHAR(100) NOT NULL DEFAULT '',

    email VARCHAR(100) NOT NULL UNIQUE,

    password_hash VARCHAR(300) NOT NULL,

    role VARCHAR(30) NOT NULL DEFAULT 'USER',

    avatar_url VARCHAR(500) NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    last_login_at TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT chk_users_role
        CHECK (role IN ('USER', 'MODERATOR', 'ADMIN')),

    INDEX idx_users_name (name), /* use index to a frequently column to FIND,FILTER,SORT,RELATION; avoid: biograhy, role(because just have 3 values), */

    INDEX idx_users_created_at (created_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


CREATE TABLE refresh_tokens (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    token_hash VARCHAR(255) NOT NULL UNIQUE,

    expires_at TIMESTAMP NOT NULL,

    revoked_at TIMESTAMP NULL DEFAULT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_refresh_tokens_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_refresh_tokens_user_id (user_id),

    INDEX idx_refresh_tokens_expires_at (expires_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;



-- =========================================================
-- CONTACTS - FRIEND REQUESTS - BLOCKS
-- =========================================================

CREATE TABLE friend_requests (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    sender_id BIGINT NOT NULL,

    receiver_id BIGINT NOT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'PENDING',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_friend_requests_sender
        FOREIGN KEY (sender_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_friend_requests_receiver
        FOREIGN KEY (receiver_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT uq_friend_request_pair
        UNIQUE (sender_id, receiver_id),

    CONSTRAINT chk_friend_request_status
        CHECK (
            status IN (
                'PENDING', /* whether user accepts or rejects a request, this entry will be deleted*/
            )
        ),

    CONSTRAINT chk_friend_request_different_users
        CHECK (sender_id <> receiver_id), /* <> avoid a user sends a request to himself  */

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;

/* CREATE TABLE CONTACTS */

CREATE TABLE user_blocks (
    blocker_id BIGINT NOT NULL,

    blocked_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (blocker_id, blocked_id),

    CONSTRAINT fk_user_blocks_blocker
        FOREIGN KEY (blocker_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_user_blocks_blocked
        FOREIGN KEY (blocked_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT chk_user_blocks_different_users
        CHECK (blocker_id <> blocked_id),

    INDEX idx_user_blocks_blocked_id
        (blocked_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- POSTS
-- =========================================================

CREATE TABLE posts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    content TEXT NOT NULL,

    photo_1_url VARCHAR(500),

    photo_2_url VARCHAR(500),

    photo_3_url VARCHAR(500),

    video_1_url VARCHAR(500),

    video_2_url VARCHAR(500),

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    INDEX idx_posts_user(user_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- CHAT AND MESSAGES
-- =========================================================

CREATE TABLE chat (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_1 VARCHAR(100) NULL,

    user_1 VARCHAR(500) NULL,

    created_by BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    CONSTRAINT fk_conversations_creator
        FOREIGN KEY (created_by)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    INDEX idx_conversations_updated_at
        (updated_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


CREATE TABLE messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    conversation_id BIGINT NOT NULL,

    sender_id BIGINT NOT NULL,

    type VARCHAR(30) NOT NULL,

    content TEXT NULL,

    reply_to_message_id BIGINT NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'SENT',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    deleted_at TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT fk_messages_conversation
        FOREIGN KEY (conversation_id)
        REFERENCES conversations (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_messages_sender
        FOREIGN KEY (sender_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_messages_reply
        FOREIGN KEY (reply_to_message_id)
        REFERENCES messages (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    CONSTRAINT chk_message_type
        CHECK (
            type IN (
                'TEXT',
                'IMAGE',
                'VIDEO',
                'AUDIO',
                'FILE',
                'SYSTEM'
            )
        ),

    CONSTRAINT chk_message_status
        CHECK (
            status IN (
                'SENT',
                'DELIVERED',
                'READ',
                'FAILED'
            )
        ),

    INDEX idx_messages_conversation_created
        (conversation_id, created_at),

    INDEX idx_messages_sender_created
        (sender_id, created_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;



-- =========================================================
-- NOTIFICATIONS
-- =========================================================


-- =========================================================
-- REPORTS AND MODERATION
-- =========================================================

CREATE TABLE reports (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    reporter_id BIGINT NOT NULL,

    target_id BIGINT NOT NULL,

    reason VARCHAR(50) NOT NULL,

    description VARCHAR(1000) NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'OPEN',

    moderator_id BIGINT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    resolved_at TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT fk_reports_reporter
        FOREIGN KEY (reporter_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_reports_moderator
        FOREIGN KEY (moderator_id)
        REFERENCES users (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    CONSTRAINT chk_reports_target_type
        CHECK (
            target_type IN (
                'USER',
                'POST',
                'COMMENT',
                'MESSAGE'
            )
        ),

    CONSTRAINT chk_reports_status
        CHECK (
            status IN (
                'OPEN',
                'IN_REVIEW',
                'RESOLVED',
                'REJECTED'
            )
        ),

    INDEX idx_reports_status_created
        (status, created_at),

    INDEX idx_reports_target
        (target_type, target_id),

    INDEX idx_reports_reporter
        (reporter_id, created_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;