import express, { type Application } from "express";
import userRoutes from "./routes/user.route.ts";
import authRoutes from "./routes/auth.route.ts";
import portofolioRoutes from "./routes/portofolio.route.ts";
import { errorMiddleware } from "./middlewares/error.middleware.ts";

const app: Application = express();

app.use(express.json());

app.use("/api/v1/user", userRoutes);
// TODO Revamp Auth with actual user from db
app.use("/api/v1/auth", authRoutes);
// TODO Add data portofolio category first
// TODO Revamp Portofolio with new db schema
app.use("/api/v1/portofolio", portofolioRoutes);

app.use(errorMiddleware);

export default app;
