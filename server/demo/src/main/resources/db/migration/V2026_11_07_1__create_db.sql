-- =========================================================
-- DATABASE: SVETLANE
-- ENGINE: InnoDB
-- MYSQL: 8.0.16+
-- =========================================================

/* 
CREATE DATABASE IF NOT EXISTS svetlane
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE svetlane;
*/

-- =========================================================
-- 1. USERS - AUTHENTICATION
-- =========================================================

CREATE TABLE users (
    id BIGINT NOT NULL AUTO_INCREMENT,

    name VARCHAR(30) NOT NULL,

    lastname VARCHAR(30) NOT NULL,

    username VARCHAR(30) NULL,

    biography VARCHAR(100) NOT NULL DEFAULT '',

    email VARCHAR(100) NOT NULL,

    password_hash VARCHAR(255) NOT NULL,

    role VARCHAR(30) NOT NULL DEFAULT 'USER',

    avatar_url VARCHAR(500) NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ON UPDATE CURRENT_TIMESTAMP,

    last_login_at TIMESTAMP NULL DEFAULT NULL,

    CONSTRAINT pk_users PRIMARY KEY (id),

    CONSTRAINT uq_users_username UNIQUE (username),

    CONSTRAINT uq_users_email UNIQUE (email),

    CONSTRAINT chk_users_role
        CHECK (role IN ('USER', 'MODERATOR', 'ADMIN')),

    INDEX idx_users_name (name),

    INDEX idx_users_created_at (created_at)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;

-- =========================================================
-- 2. REFRESH TOKENS
-- =========================================================

CREATE TABLE refresh_tokens (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_id BIGINT NOT NULL,

    token_hash VARCHAR(255) NOT NULL,

    expires_at TIMESTAMP NOT NULL,

    revoked_at TIMESTAMP NULL DEFAULT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_refresh_tokens PRIMARY KEY (id),

    CONSTRAINT uq_refresh_tokens_hash UNIQUE (token_hash),

    CONSTRAINT fk_refresh_tokens_user
        FOREIGN KEY (user_id)
        REFERENCES users (id)
        ON DELETE CASCADE
        ON UPDATE CASCADE,

    INDEX idx_refresh_tokens_user_id (user_id),

    INDEX idx_refresh_tokens_expires_at (expires_at),

    INDEX idx_refresh_tokens_user_revoked
        (user_id, revoked_at)

) ENGINE=InnoDB
  DEFAULT CHARSET=utf8mb4
  COLLATE=utf8mb4_0900_ai_ci;


-- =========================================================
-- 3. FRIEND REQUESTS
-- =========================================================

CREATE TABLE friend_requests (
    id BIGINT NOT NULL AUTO_INCREMENT,
    sender_id BIGINT NOT NULL,
    receiver_id BIGINT NOT NULL,


    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_friend_requests PRIMARY KEY (id),

    CONSTRAINT fk_friend_requests_sender
        FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_friend_requests_receiver
        FOREIGN KEY (receiver_id)
        REFERENCES users(id)
        ON DELETE CASCADE,



    CONSTRAINT chk_friend_requests_different_users /* avoid sends himself a friend request*/
        CHECK (sender_id <> receiver_id)


) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;


-- =========================================================
-- 4. CONTACTS
-- =========================================================

CREATE TABLE contacts (

    id BIGINT NOT NULL AUTO_INCREMENT,

    user_1_id BIGINT NOT NULL,
    user_2_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_contacts PRIMARY KEY (id),

    CONSTRAINT uq_contacts_users
        UNIQUE (user_1_id, user_2_id),

    /* With this we ensure that (5,10) and (10,5) never can coexists in the table */
    CONSTRAINT chk_contacts_order
        CHECK (user_1_id < user_2_id),

    CONSTRAINT fk_contacts_user_1
        FOREIGN KEY (user_1_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_contacts_user_2
        FOREIGN KEY (user_2_id)
        REFERENCES users(id)
        ON DELETE CASCADE,


    INDEX idx_contacts_user_2 (user_2_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;

-- =========================================================
-- 5. USER BLOCKS
-- =========================================================

CREATE TABLE user_blocks (
    blocker_id BIGINT NOT NULL,
    blocked_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_user_blocks
        PRIMARY KEY (blocker_id, blocked_id),

    CONSTRAINT fk_user_blocks_blocker
        FOREIGN KEY (blocker_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_user_blocks_blocked
        FOREIGN KEY (blocked_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    INDEX idx_user_blocks_blocked_id (blocked_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;



-- =========================================================
-- 6. POSTS
-- =========================================================

CREATE TABLE posts (
    id BIGINT NOT NULL AUTO_INCREMENT,
    user_id BIGINT NOT NULL,
    title TEXT NOT NULL,
    content TEXT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    photo_url TEXT NULL,

    CONSTRAINT pk_posts PRIMARY KEY (id),

    CONSTRAINT fk_posts_user
        FOREIGN KEY (user_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    INDEX idx_posts_user_created (user_id, created_at)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;




-- =========================================================
-- 7. POST MEDIA
-- =========================================================


CREATE TABLE post_media (
    id BIGINT NOT NULL AUTO_INCREMENT,
    post_id BIGINT NOT NULL,

    media_url VARCHAR(500) NOT NULL,
    media_type VARCHAR(20) NOT NULL,

    CONSTRAINT pk_post_media PRIMARY KEY (id),

    CONSTRAINT fk_post_media_post
        FOREIGN KEY (post_id)
        REFERENCES posts(id)
        ON DELETE CASCADE,

    CONSTRAINT chk_post_media_type
        CHECK (media_type IN ('IMAGE', 'VIDEO')),

    INDEX idx_post_media_post (post_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;






-- =========================================================
-- 8. CHATS
-- =========================================================

CREATE TABLE chats (
    id BIGINT NOT NULL AUTO_INCREMENT,

    user_1_id BIGINT NOT NULL,
    user_2_id BIGINT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_chats PRIMARY KEY (id),

    CONSTRAINT fk_chats_user_1
        FOREIGN KEY (user_1_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_chats_user_2
        FOREIGN KEY (user_2_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    CONSTRAINT uq_chats_users
        UNIQUE (user_1_id, user_2_id),

/* Avoid duplicated conversations, check to values are not equals. */
        CONSTRAINT chk_chats_different_users
    CHECK (user_1_id <> user_2_id),

    CONSTRAINT chk_chats_order
    CHECK (user_1_id < user_2_id),

    INDEX idx_chats_user_2 (user_2_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;




-- =========================================================
-- 9. MESSAGES
-- =========================================================

CREATE TABLE messages (
    id BIGINT NOT NULL AUTO_INCREMENT,

    chat_id BIGINT NOT NULL,
    sender_id BIGINT NOT NULL,

    content TEXT NOT NULL,

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_messages PRIMARY KEY (id),

    CONSTRAINT fk_messages_chat
        FOREIGN KEY (chat_id)
        REFERENCES chats(id)
        ON DELETE CASCADE,

    CONSTRAINT fk_messages_sender
        FOREIGN KEY (sender_id)
        REFERENCES users(id)
        ON DELETE CASCADE,

    INDEX idx_messages_chat_created (chat_id, created_at),
    INDEX idx_messages_sender (sender_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;






-- =========================================================
-- 10. REPORTS - MODERATION
-- =========================================================
CREATE TABLE reports (
    id BIGINT NOT NULL AUTO_INCREMENT,

    reporter_id BIGINT NOT NULL,
    target_id BIGINT NOT NULL,
    moderator_id BIGINT NULL DEFAULT NULL,

    reason VARCHAR(50) NOT NULL,
    description VARCHAR(1000) NULL,

    status VARCHAR(30) NOT NULL DEFAULT 'OPEN',

    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT pk_reports PRIMARY KEY (id),

    CONSTRAINT fk_reports_reporter
        FOREIGN KEY (reporter_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_reports_target
        FOREIGN KEY (target_id)
        REFERENCES users(id)
        ON DELETE RESTRICT,

    CONSTRAINT fk_reports_moderator
        FOREIGN KEY (moderator_id)
        REFERENCES users(id)
        ON DELETE SET NULL,

    CONSTRAINT chk_reports_status
        CHECK (
            status IN (
                'OPEN',
                'IN_REVIEW',
                'RESOLVED',
                'REJECTED'
            )
        ),

    INDEX idx_reports_status_created (status, created_at),
    INDEX idx_reports_target (target_id),
    INDEX idx_reports_moderator (moderator_id)

) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;
