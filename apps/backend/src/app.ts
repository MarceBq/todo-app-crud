import express from "express";
import taskRoutes from "./routes/task.routes";
import { errorMiddleware } from "./middleware/error.middleware";

export const app = express();

app.use(express.json());

app.use("/api", taskRoutes);

app.use(errorMiddleware);
