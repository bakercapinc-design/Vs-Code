// Environment Configuration for Automation Dashboard
// Created: October 23, 2025 (brand refinement 2025-10-23)

const readEnv = (key, fallback) => {
    if (typeof process !== 'undefined' && process.env && process.env[key]) {
        return process.env[key];
    }
    if (typeof window !== 'undefined' && window.ENV && window.ENV[key]) {
        return window.ENV[key];
    }
    return fallback;
};

const toNumber = (value, fallback) => {
    const parsed = Number(value);
    return Number.isNaN(parsed) ? fallback : parsed;
};

const hostname = typeof window !== 'undefined' ? window.location.hostname : 'localhost';
const environment = ['localhost', '127.0.0.1', '::1'].includes(hostname) ? 'development' : 'production';

const CONFIG = {
    ENVIRONMENT: environment,

    APIS: {
        TWILIO: {
            ACCOUNT_SID: readEnv('TWILIO_SID', 'your_twilio_account_sid'),
            AUTH_TOKEN: readEnv('TWILIO_TOKEN', 'your_twilio_auth_token'),
            PHONE_NUMBER: readEnv('TWILIO_PHONE', '+1234567890')
        },

        STRIPE: {
            PUBLISHABLE_KEY: readEnv('STRIPE_PUBLISHABLE_KEY', 'pk_test_your_stripe_key'),
            SECRET_KEY: readEnv('STRIPE_SECRET_KEY', 'sk_test_your_stripe_secret')
        },

        SENDGRID: {
            API_KEY: readEnv('SENDGRID_API_KEY', 'your_sendgrid_api_key'),
            FROM_EMAIL: readEnv('FROM_EMAIL', 'orders@olbartsbbq.com')
        },

        WEATHER: {
            API_KEY: readEnv('WEATHER_API_KEY', 'your_weather_api_key'),
            BASE_URL: 'https://api.openweathermap.org/data/2.5'
        },

        GOOGLE: {
            API_KEY: readEnv('GOOGLE_API_KEY', 'your_google_api_key'),
            CALENDAR_ID: readEnv('CALENDAR_ID', 'primary')
        }
    },

    DATABASE: {
        DEV: {
            HOST: readEnv('DB_DEV_HOST', 'localhost'),
            PORT: toNumber(readEnv('DB_DEV_PORT', 3306), 3306),
            NAME: readEnv('DB_DEV_NAME', 'ol_bart_catering_dev'),
            USER: readEnv('DB_DEV_USER', 'root'),
            PASSWORD: readEnv('DB_DEV_PASSWORD', 'password')
        },

        PROD: {
            HOST: readEnv('DB_HOST', 'your-database-host.com'),
            PORT: toNumber(readEnv('DB_PORT', 3306), 3306),
            NAME: readEnv('DB_NAME', 'ol_bart_catering'),
            USER: readEnv('DB_USER', 'admin'),
            PASSWORD: readEnv('DB_PASSWORD', 'secure_password')
        }
    },

    BUSINESS: {
        NAME: "Ol' Bart's BBQ Catering",
        PHONE: '+1 (555) 123-BBQ1',
        EMAIL: 'orders@olbartsbbq.com',
        ADDRESS: '123 Smokehouse Lane, Austin, TX 78701',
        TIMEZONE: 'America/Chicago',

        HOURS: {
            MONDAY: { open: '09:00', close: '18:00' },
            TUESDAY: { open: '09:00', close: '18:00' },
            WEDNESDAY: { open: '09:00', close: '18:00' },
            THURSDAY: { open: '09:00', close: '18:00' },
            FRIDAY: { open: '09:00', close: '20:00' },
            SATURDAY: { open: '08:00', close: '20:00' },
            SUNDAY: { open: '10:00', close: '16:00' }
        },

        LEAD_TIMES: {
            SMALL_EVENT: 24,
            LARGE_EVENT: 72,
            HOLIDAY_EVENT: 168
        }
    },

    AUTOMATION: {
        RESPONSE_DELAY: 2,

        REMINDERS: {
            INITIAL_CONFIRMATION: 1,
            MENU_CONFIRMATION: 48,
            FINAL_DETAILS: 24,
            DAY_OF_EVENT: 2
        },

        INVENTORY: {
            LOW_STOCK_THRESHOLD: 0.2,
            REORDER_MULTIPLIER: 1.5,
            CRITICAL_ITEMS: ['brisket', 'ribs', 'pulled_pork', 'sausage']
        },

        PRICING: {
            PEAK_SEASON_MULTIPLIER: 1.2,
            LAST_MINUTE_SURCHARGE: 1.15,
            LARGE_ORDER_DISCOUNT: 0.95,
            REPEAT_CUSTOMER_DISCOUNT: 0.9
        }
    },

    FEATURES: {
        AUTO_ORDERING: true,
        SMS_NOTIFICATIONS: true,
        EMAIL_AUTOMATION: true,
        DYNAMIC_PRICING: true,
        STAFF_SCHEDULING: true,
        INVENTORY_MANAGEMENT: true,
        ANALYTICS_TRACKING: true,
        WEATHER_INTEGRATION: true,
        PAYMENT_PROCESSING: true,
        FEEDBACK_COLLECTION: true
    },

    DEBUG: {
        CONSOLE_LOGGING: true,
        API_LOGGING: true,
        ERROR_REPORTING: true,
        PERFORMANCE_MONITORING: true
    }
};

if (typeof module !== 'undefined' && module.exports) {
    module.exports = CONFIG;
} else {
    window.AUTOMATION_CONFIG = CONFIG;
}

const activeFeatures = Object.keys(CONFIG.FEATURES).filter((key) => CONFIG.FEATURES[key]);
console.log('🚀 Automation configuration loaded:', CONFIG.ENVIRONMENT);
console.log('✅ Features active:', activeFeatures.length);

const validateConfiguration = () => {
    const errors = [];

    if (CONFIG.APIS.TWILIO.ACCOUNT_SID.includes('your_')) {
        errors.push('Twilio API keys need to be configured');
    }

    if (CONFIG.APIS.STRIPE.SECRET_KEY.includes('your_')) {
        errors.push('Stripe API keys need to be configured');
    }

    if (CONFIG.APIS.SENDGRID.API_KEY.includes('your_')) {
        errors.push('SendGrid API key needs to be configured');
    }

    if (errors.length > 0) {
        console.warn('⚠️ Configuration issues detected:', errors);
        return false;
    }

    console.log('✅ Configuration validation passed');
    return true;
};

validateConfiguration();