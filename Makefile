DEV = docker compose -f docker-compose.yml -f docker-compose.dev.yml

help: ## show available cmds
	@grep -E '^[a-zA-Z_-]+:.*?## ' $(MAKEFILE_LIST) | awk 'BEGIN {FS = ":.*?## "}; {printf "  %-12s %s\n", $$1, $$2}'

# ---------- DEVELOPMENT ----------

dev-infra: ## up DB, phpMyAdmin
	$(DEV) up -d db phpmyadmin
	
	
# ---------- PRODUCCIÓN ----------

prod-update:
	docker compose build server fastapi

prod-up:
	docker compose up

prod-build: ## Levanta todo empaquetado (como producción)
	docker compose up --build -d

prod-down: ## Detiene todo el stack
	docker compose down
	
build: ## Reconstruye imágenes sin cache
	docker compose build --no-cache

clean: ## Elimina contenedores y redes (conserva imágenes, volumenes)
	docker compose down --remove-orphans

clean-all: ## Elimina contenedores, volúmenes e imágenes huérfanas
	docker compose down -v --remove-orphans
	docker image prune -f
