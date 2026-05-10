#!/bin/sh

# Set defaults
# VITE_API_BASE_URL: The URL the browser uses (e.g., /api or http://localhost:3000)
# BACKEND_URL: The internal URL Nginx uses to proxy those requests
VITE_API_BASE_URL="${VITE_API_BASE_URL:-/api}"
BACKEND_URL="${BACKEND_URL:-http://host.docker.internal:3000}"

# 1. Create the runtime env-config.js for the React app
echo "window._env_ = {" > /usr/share/nginx/html/env-config.js
echo "  VITE_API_BASE_URL: \"$VITE_API_BASE_URL\"" >> /usr/share/nginx/html/env-config.js
echo "};" >> /usr/share/nginx/html/env-config.js

# 2. Configure Nginx to proxy API requests if VITE_API_BASE_URL is a relative path
if echo "$VITE_API_BASE_URL" | grep -q "^/"; then
    echo "Configuring Nginx proxy: $VITE_API_BASE_URL -> $BACKEND_URL"
    cat <<EOF > /etc/nginx/conf.d/default.conf
server {
    listen 80;

    location /health {
        access_log off;
        default_type text/plain;
        # Basic validation: ensure the UI assets and config exist
        if (!-f /usr/share/nginx/html/index.html) {
            return 503 "unhealthy: index.html missing\n";
        }
        if (!-f /usr/share/nginx/html/env-config.js) {
            return 503 "unhealthy: env-config.js missing\n";
        }
        return 200 "healthy\n";
    }

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files \$uri \$uri/ /index.html;
    }

    location $VITE_API_BASE_URL/ {
        proxy_pass $BACKEND_URL/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host \$host;
        proxy_cache_bypass \$http_upgrade;
    }
}
EOF
else
    echo "Using absolute API URL: $VITE_API_BASE_URL. No Nginx proxy configured."
    cat <<EOF > /etc/nginx/conf.d/default.conf
server {
    listen 80;

    location /health {
        access_log off;
        default_type text/plain;
        # Basic validation: ensure the UI assets and config exist
        if (!-f /usr/share/nginx/html/index.html) {
            return 503 "unhealthy: index.html missing\n";
        }
        if (!-f /usr/share/nginx/html/env-config.js) {
            return 503 "unhealthy: env-config.js missing\n";
        }
        return 200 "healthy\n";
    }

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files \$uri \$uri/ /index.html;
    }
}
EOF
fi

# Execute the original Nginx command (passed via CMD)
exec "$@"
