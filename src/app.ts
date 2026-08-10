import express, { type Application } from "express";
import userRoutes from "./routes/user.route.ts";
import authRoutes from "./routes/auth.route.ts";
import portofolioRoutes from "./routes/portofolio.route.ts";
import blockedDateRoutes from "./routes/blocked-date.route.ts";
import portofolioCategoryRoutes from "./routes/portofolio-category.route.ts";
import { errorMiddleware } from "./middlewares/error.middleware.ts";

const app: Application = express();

app.use(express.json());

app.use("/api/v1/user", userRoutes);
app.use("/api/v1/blocked-date", blockedDateRoutes);
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/portofolio-category", portofolioCategoryRoutes);
// TODO Revamp Portofolio with new db schema
app.use("/api/v1/portofolio", portofolioRoutes);

app.use(errorMiddleware);

export default app;
