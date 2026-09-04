#!/bin/bash
# Safety net, not the deploy path: any NEW FE VM (autohealing, scale-up, prod
# roll) boots with the beta FE container restored. Deploys happen via
# cloudbuild-beta.yaml's in-place swap. Runs as root on COS at boot only;
# --restart=always covers mid-life container crashes.
#
# NEXT_PUBLIC_* values are baked into the image at build time — only the
# server-side API-route base URL is needed at runtime.
set -e

PROJECT=$(curl -s -H "Metadata-Flavor: Google" "http://metadata.google.internal/computeMetadata/v1/project/project-id")
TOKEN=$(curl -s -H "Metadata-Flavor: Google" "http://metadata.google.internal/computeMetadata/v1/instance/service-accounts/default/token" \
  | sed -n 's/.*"access_token" *: *"\([^"]*\)".*/\1/p')

# COS has no gcloud/jq/python — Secret Manager via REST + sed.
fetch_secret() {
  curl -s -H "Authorization: Bearer $TOKEN" \
    "https://secretmanager.googleapis.com/v1/projects/$PROJECT/secrets/$1/versions/latest:access" \
    | sed -n 's/.*"data" *: *"\([^"]*\)".*/\1/p' | base64 -d
}

API_URL=$(fetch_secret PRODUCTION_BETA_API_URL)
TOLGEE_API_URL=$(fetch_secret PRODUCTION_TOLGEE_API_URL)
TOLGEE_API_KEY=$(fetch_secret PRODUCTION_TOLGEE_API_KEY)

# COS root fs is read-only — root's docker config goes under /var
export DOCKER_CONFIG=/var/lib/app-beta-fe-docker
mkdir -p "$DOCKER_CONFIG"
docker-credential-gcr configure-docker --registries=gcr.io

docker pull "gcr.io/$PROJECT/beta-nbs-frontend:beta"
docker rm -f app-beta-fe 2>/dev/null || true
docker run -d --name app-beta-fe -p 3001:3000 --restart=always \
  -e NEXT_PUBLIC_API_URL="$API_URL" \
  -e TOLGEE_API_URL="$TOLGEE_API_URL" \
  -e TOLGEE_API_KEY="$TOLGEE_API_KEY" \
  "gcr.io/$PROJECT/beta-nbs-frontend:beta"
