import cors from "cors";
import express from "express";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";
import { router } from "./app/routes";

const app = express();

// Middleware;
app.use(express.json());
app.use(cors());

// Routes;
app.use("/api/v1", router);

// Error handler;
app.use(globalErrorHandler);
app.use(notFound);

export default app;