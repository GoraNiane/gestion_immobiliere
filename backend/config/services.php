<?php

return [

    'postmark' => [
        'token' => env('POSTMARK_TOKEN'),
    ],

    'ses' => [
        'key' => env('AWS_ACCESS_KEY_ID'),
        'secret' => env('AWS_SECRET_ACCESS_KEY'),
        'region' => env('AWS_DEFAULT_REGION', 'us-east-1'),
    ],

    'slack' => [
        'notifications' => [
            'bot_user_oauth_token' => env('SLACK_BOT_USER_OAUTH_TOKEN'),
            'channel' => env('SLACK_BOT_USER_DEFAULT_CHANNEL'),
        ],
    ],

    // Intégration Wave Sénégal
    'wave' => [
        'sandbox' => env('WAVE_SANDBOX', true),
        'base_url' => env('WAVE_BASE_URL', 'https://api.wave.com/v1'),
        'api_key' => env('WAVE_API_KEY'),
        'webhook_secret' => env('WAVE_WEBHOOK_SECRET', 'wave_test_secret'),
    ],

    // Intégration Orange Money Sénégal (Sonatel)
    'orange_money' => [
        'sandbox' => env('ORANGE_MONEY_SANDBOX', true),
        'base_url' => env('ORANGE_MONEY_BASE_URL', 'https://api.orange-sonatel.com/api/eWallet/v1'),
        'merchant_key' => env('ORANGE_MONEY_MERCHANT_KEY'),
        'api_token' => env('ORANGE_MONEY_API_TOKEN'),
        'webhook_secret' => env('ORANGE_MONEY_WEBHOOK_SECRET', 'om_test_secret'),
    ],

    // Passerelle WhatsApp / SMS optionnelle pour les rappels automatiques
    'messaging' => [
        'whatsapp_webhook_url' => env('WHATSAPP_WEBHOOK_URL'),
    ],

];

