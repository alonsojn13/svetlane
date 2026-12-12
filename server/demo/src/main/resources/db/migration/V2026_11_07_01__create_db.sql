-- =========================================================
-- DATABASE: SVETLANE
-- ENGINE: InnoDB
-- MYSQL: 8.0.16+
-- =========================================================


CREATE DATABASE IF NOT EXISTS svetlane
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE svetlane;


-- =========================================================
-- 1. USERS - AUTHENTICATION
-- =========================================================

CREATE TABLE users (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    name VARCHAR(30) NOT NULL,

    lastname VARCHAR(30) NOT NULL,

    username VARCHAR(30) NULL UNIQUE,

    biography VARCHAR(100) NOT NULL DEFAULT '',

    email VARCHAR(100) NOT NULL UNIQUE,

    password_hash VARCHAR(255) NOT NULL,

    role VARCHAR(30) NOT NULL DEFAULT 'USER',

    avatar_url VARCHAR(500) NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    last_login_at TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT chk_users_role
        CHECK (role IN ('USER', 'MODERATOR', 'ADMIN')),

    INDEX idx_users_name (name),

    INDEX idx_users_created_at (created_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 2. REFRESH TOKENS
-- =========================================================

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

    INDEX idx_refresh_tokens_expires_at (expires_at),

    INDEX idx_refresh_tokens_user_revoked
        (user_id, revoked_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 3. FRIEND REQUESTS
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
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_friend_requests_receiver
        FOREIGN KEY (receiver_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT uq_friend_request_pair
        UNIQUE (sender_id, receiver_id),

    CONSTRAINT chk_friend_request_status
        CHECK (status IN ('PENDING')),

    CONSTRAINT chk_friend_request_different_users
        CHECK (sender_id <> receiver_id),

    INDEX idx_friend_requests_receiver_status
        (receiver_id, status)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 4. CONTACTS
-- =========================================================

CREATE TABLE contacts (
    user_1_id BIGINT NOT NULL,

    user_2_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    PRIMARY KEY (user_1_id, user_2_id),

    CONSTRAINT fk_contacts_user_1
        FOREIGN KEY (user_1_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_contacts_user_2
        FOREIGN KEY (user_2_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT chk_contacts_different_users
        CHECK (user_1_id < user_2_id),

    INDEX idx_contacts_user_2
        (user_2_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 5. USER BLOCKS
-- =========================================================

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
-- 6. POSTS
-- =========================================================

CREATE TABLE posts (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_id BIGINT NOT NULL,

    content TEXT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_posts_user_created
        (user_id, created_at)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 7. POST MEDIA
-- =========================================================

CREATE TABLE post_media (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    post_id BIGINT NOT NULL,

    media_url VARCHAR(500) NOT NULL,

    media_type VARCHAR(20) NOT NULL,

    CONSTRAINT fk_post_media_post
        FOREIGN KEY (post_id)
        REFERENCES posts (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT chk_post_media_type
        CHECK (media_type IN ('IMAGE', 'VIDEO')),

    INDEX idx_post_media_post
        (post_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 8. CHATS
-- =========================================================

CREATE TABLE chats (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    user_1_id BIGINT NOT NULL,

    user_2_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_chats_user_1
        FOREIGN KEY (user_1_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_chats_user_2
        FOREIGN KEY (user_2_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT chk_chats_different_users
        CHECK (user_1_id < user_2_id),

    CONSTRAINT uq_chats_users
        UNIQUE (user_1_id, user_2_id),

    INDEX idx_chats_user_2
        (user_2_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 9. MESSAGES
-- =========================================================

CREATE TABLE messages (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    chat_id BIGINT NOT NULL,

    sender_id BIGINT NOT NULL,

    content TEXT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_messages_chat
        FOREIGN KEY (chat_id)
        REFERENCES chats (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    CONSTRAINT fk_messages_sender
        FOREIGN KEY (sender_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_messages_chat_created
        (chat_id, created_at),

    INDEX idx_messages_sender
        (sender_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;


-- =========================================================
-- 10. REPORTS - MODERATION
-- =========================================================

CREATE TABLE reports (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,

    reporter_id BIGINT NOT NULL,

    target_id BIGINT NOT NULL,

    moderator_id BIGINT NULL DEFAULT NULL,

    reason VARCHAR(50) NOT NULL,

    description VARCHAR(1000) NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'OPEN',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT fk_reports_reporter
        FOREIGN KEY (reporter_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_reports_target
        FOREIGN KEY (target_id)
        REFERENCES users (id)
        ON DELETE RESTRICT
        ON UPDATE CASCADE,

    CONSTRAINT fk_reports_moderator
        FOREIGN KEY (moderator_id)
        REFERENCES users (id)
        ON DELETE SET NULL
        ON UPDATE CASCADE,

    CONSTRAINT chk_reports_status
        CHECK (
            status IN (
                'OPEN',
                'IN_REVIEW',
                'RESOLVED',
                'REJECTED'
            )
        ),

    CONSTRAINT chk_reports_different_users
        CHECK (reporter_id <> target_id),

    INDEX idx_reports_status_created
        (status, created_at),

    INDEX idx_reports_target
        (target_id),

    INDEX idx_reports_moderator
        (moderator_id)

) ENGINE = InnoDB
  DEFAULT CHARACTER SET = utf8mb4
  COLLATE = utf8mb4_0900_ai_ci;

