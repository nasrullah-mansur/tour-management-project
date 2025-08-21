/* eslint-disable no-console */
import { Server } from "http";
import express from "express";
import type { Request, Response } from "express";
import mongoose from "mongoose";
import { envVars } from "./app/config/env";


let server: Server;

const app = express();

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

startServer();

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

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "welcome to tour management system backend"
    })
})


