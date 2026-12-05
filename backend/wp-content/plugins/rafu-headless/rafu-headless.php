<?php
/**
 * Plugin Name: Rafu Headless
 * Description: Headless tweaks: CORS for the Next.js frontend, preview/frontend links.
 * Version: 0.1.0
 */

defined('ABSPATH') || exit;

function rafu_frontend_url(): string {
	return rtrim(defined('FRONTEND_URL') ? FRONTEND_URL : 'http://localhost:3000', '/');
}

// Allow the Next.js origin to call the REST API.
add_action('rest_api_init', function () {
	remove_filter('rest_pre_serve_request', 'rest_send_cors_headers');
	add_filter('rest_pre_serve_request', function ($value) {
		header('Access-Control-Allow-Origin: ' . rafu_frontend_url());
		header('Access-Control-Allow-Methods: GET, POST, PUT, PATCH, DELETE, OPTIONS');
		header('Access-Control-Allow-Headers: Authorization, Content-Type, Cart-Token, Nonce');
		header('Access-Control-Expose-Headers: Cart-Token, X-WP-Total, X-WP-TotalPages');
		header('Vary: Origin');
		return $value;
	});
}, 15);
