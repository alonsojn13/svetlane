DEV = docker compose -f docker-compose.yml

help: ## show available cmds
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\n", $$1, $$2}'

# ---------- DEVELOPMENT ----------
# Client:     http://localhost:3000
# Server:     http://localhost:8080
# FastAPI:    http://localhost:8000
# phpMyAdmin: http://localhost:8081
# MySQL:      localhost:3306


dev-up:
	$(DEV) up

dev-build:
	$(DEV) up --build

dev-down:
	$(DEV) down

dev-infra: ## up DB, phpMyAdmin
	$(DEV) up -d db phpmyadmin
	
# ---------- PRODUCTION ----------

prod-update:
	docker compose build server fastapi

prod-up:
	docker compose up

prod-build:
	docker compose up --build -d

prod-down:
	docker compose down


# ---------- CLEANING ----------

build: ## Reconstruye imágenes sin cache
	docker compose build --no-cache

clean: ## Elimina contenedores y redes (conserva imágenes, volumenes)
	$(DEV) down --remove-orphans

clean-all: ## Elimina contenedores, volúmenes e imágenes huérfanas
	docker compose down -v --remove-orphans
	docker image prune -f


clean-db:
	docker compose down -v db