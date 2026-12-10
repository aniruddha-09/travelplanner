const path = require("path");

require("dotenv").config({
    path: path.join(__dirname, "..", ".env"),
    quiet: true,
});

const REQUIRED_ENV = ["MONGODB_URI", "SESSION_SECRET"];

function isBlank(value) {
    return typeof value !== "string" || value.trim() === "";
}

const missing = REQUIRED_ENV.filter((name) => isBlank(process.env[name]));

if (missing.length > 0) {
    console.error("Missing required environment variables:");
    for (const name of missing) {
        console.error(`  - ${name}`);
    }
    console.error(
        "Copy .env.example to .env, set the required values, and start the app again."
    );
    process.exit(1);
}

module.exports = {
    mongodbUri: process.env.MONGODB_URI.trim(),
    sessionSecret: process.env.SESSION_SECRET.trim(),
    port: !isBlank(process.env.PORT) ? process.env.PORT.trim() : 3000,
};
