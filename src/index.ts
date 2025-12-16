import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import helmet from "helmet";
import swaggerUi from "swagger-ui-express";
import logger from "./utils/logger";
import { validateEnv } from "./utils/validateEnv";
import { errorHandler, notFoundHandler } from "./middlewares/errorHandler";
import swaggerSpec from "./config/swagger";
const paymentsRouter = await import("./routes/payments.ts");

dotenv.config({
    path: "./.env"
});

validateEnv();

const app = express();

app.use(helmet());

app.use(cors({
    origin: process.env.CORS_ORIGIN || '*',
    methods: ['GET', 'POST', 'PATCH'],
}));

app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// serve as health check endpoint
app.get("/", (req,res) => {
    res.send("Payment Service is up and running!")
});

const PORT = process.env.PORT;

app.use("/api/v1/payments", paymentsRouter.default);

app.use(notFoundHandler);

app.use(errorHandler);

app.listen(PORT, () => {
    logger.info(`Payment Service running on port ${PORT}`);
    logger.info(`API Documentation available at http://localhost:${PORT}/api-docs`);
})