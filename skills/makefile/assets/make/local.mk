# Managed by abraham-harness, sha256=0c110dbfc4c488c8545ff52babbf1dd99c5b8a9c7124ffb4a9934dfd0cb459d0. Put your own targets in make/project.mk.
# Local: the whole stack in Docker, with no paid services and no remote secrets.

.PHONY: setup local local-down local-logs local-status local-reset

APP_DIRS ?= apps/api apps/client

# Shared guard for local, dev and prod. This also overrides older root templates.
override define ensure-docker
	@if ! docker info > /dev/null 2>&1; then \
		echo "Docker is unavailable. Start it manually or check access to the selected Docker context, then retry." >&2; \
		exit 1; \
	fi
endef

setup: ## Create .env.local from .env.example in each app, keeping existing files
	@for dir in $(APP_DIRS); do \
		if [ -f "$$dir/.env.example" ] && [ ! -f "$$dir/.env.local" ]; then \
			cp "$$dir/.env.example" "$$dir/.env.local"; \
			echo "Created $$dir/.env.local"; \
		fi; \
	done

local: setup ## Start the whole local stack in Docker
	$(ensure-docker)
	$(COMPOSE_LOCAL) up -d --build --wait

local-down: ## Stop the local stack, and keep its data
	$(ensure-docker)
	$(COMPOSE_LOCAL) down

local-logs: ## Follow the logs of the local stack
	$(ensure-docker)
	$(COMPOSE_LOCAL) logs -f --tail=100

local-status: ## Show the containers of the local stack
	$(ensure-docker)
	$(COMPOSE_LOCAL) ps

local-reset: ## DELETE local volumes and start again (needs CONFIRM=yes)
	@if [ "$(CONFIRM)" != "yes" ]; then \
		echo "This deletes volumes for local Compose project $(PROJECT)-local (infra/docker-compose.local.yml). Run: make local-reset CONFIRM=yes"; \
		exit 1; \
	fi
	$(ensure-docker)
	@echo "Deleting volumes for local Compose project $(PROJECT)-local (infra/docker-compose.local.yml)."
	$(COMPOSE_LOCAL) down -v
	$(COMPOSE_LOCAL) up -d --build --wait
