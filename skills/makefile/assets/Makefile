# Root Makefile: a thin dispatcher. Targets live in the modules under make/.
# Run `make` to see every target.

.DEFAULT_GOAL := help
.PHONY: help

PROJECT ?= {{PROJECT_NAME}}
PM      ?= pnpm

# Commands that provide secrets to an environment, for example:
#   SECRETS_DEV = doppler run --config dev --
SECRETS_LOCAL ?=
SECRETS_DEV   ?=
SECRETS_PROD  ?=

COMPOSE       = docker compose --project-directory .
COMPOSE_LOCAL = $(SECRETS_LOCAL) $(COMPOSE) -p $(PROJECT)-local -f infra/docker-compose.local.yml
COMPOSE_DEV   = $(SECRETS_DEV) $(COMPOSE) -p $(PROJECT)-dev -f infra/docker-compose.dev.yml
COMPOSE_PROD  = $(SECRETS_PROD) $(COMPOSE) -p $(PROJECT)-prod -f infra/docker-compose.prod.yml

include make/local.mk
include make/dev.mk
include make/prod.mk
include make/code.mk
-include make/project.mk

help: ## Show this help
	@grep -hE '^[a-zA-Z0-9_-]+:.*## ' $(MAKEFILE_LIST) \
		| sed -E 's/:.*## / ## /' \
		| awk 'BEGIN {FS = " ## "}; {printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2}'
