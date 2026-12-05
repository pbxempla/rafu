#!/bin/sh
# One-time WordPress + WooCommerce bootstrap. Run: docker compose --profile setup run --rm wpcli
set -e
cd /var/www/html
until wp db check >/dev/null 2>&1; do echo "waiting for db..."; sleep 2; done
if ! wp core is-installed; then
  wp core install --url="http://localhost:8080" --title="Rafu Calcutta" \
    --admin_user=admin --admin_password="${WP_ADMIN_PASSWORD}" --admin_email=admin@example.com --skip-email
fi
wp rewrite structure '/%postname%/' --hard
wp plugin install woocommerce --activate
wp plugin activate rafu-headless
wp option update woocommerce_api_enabled yes
echo "Done. Create WooCommerce REST keys: WP Admin > WooCommerce > Settings > Advanced > REST API"
