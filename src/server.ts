/* eslint-disable no-console */
import { Server } from "http";

import mongoose from "mongoose";
import app from "./app";
import { envVars } from "./app/config/env";
import { seedSuperAdmin } from "./app/utils/seedSuperAdmin";


let server: Server;

const startServer = async () => {
    try {

        await mongoose.connect(envVars.DB_URL);
        console.log('connected to db');

        server = app.listen(envVars.PORT, () => {
            console.log(`Server is listing in port: ${envVars.PORT}`);
        })
    } catch (error) {
        console.log(error);
    }
}

(async () => {
    await startServer();
    await seedSuperAdmin();
})()


// Server Error Handlers;
process.on('SIGTERM', (err) => {
    console.log('Sigterm signal received... Server shutting down..', err);

    if (server) {
        server.close(() => {
            process.exit(1);
        })
    }

    process.exit(1);
})

process.on('SIGINT', (err) => {
    console.log('Sigint signal received... Server shutting down..', err);

    if (server) {
        server.close(() => {
            process.exit(1);
        })
    }

    process.exit(1);
})

process.on('unhandledRejection', (err) => {
    console.log('Unhandled Rejection detected... Server shutting down..', err);

    if (server) {
        server.close(() => {
            process.exit(1);
        })
    }

    process.exit(1);
})

process.on('uncaughtException', (err) => {
    console.log('Uncaught Exception detected... Server shutting down..', err);

    if (server) {
        server.close(() => {
            process.exit(1);
        })
    }

    process.exit(1);
})

// Promise.reject(new Error('I forgot to catch this promise'));
// throw new Error("i forgot to handle this local error");




