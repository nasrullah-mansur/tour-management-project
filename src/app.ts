import type { Request, Response } from "express";
import express from "express";
import cors from "cors"
import { router } from "./app/routes";
import { globalErrorHandler } from "./app/middlewares/globalErrorHandler";
import { notFound } from "./app/middlewares/notFound";



const app = express();



// Middleware;
app.use(express.json());
app.use(cors());

// Routes;
app.use("/api/v1", router);

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        message: "welcome to tour management system backend"
    })
})

// Error handler;

app.use(globalErrorHandler);
app.use(notFound);

export default app;