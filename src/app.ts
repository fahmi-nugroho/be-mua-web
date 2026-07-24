import express, { type Application } from "express";
import authRoutes from "./routes/auth.route.ts";
import portofolioRoutes from "./routes/portofolio.route.ts";
import { errorMiddleware } from "./middlewares/error.middleware.ts";

const app: Application = express();

app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/portofolio", portofolioRoutes);

app.use(errorMiddleware);

export default app;
