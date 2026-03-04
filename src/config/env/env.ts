import dotenv from "dotenv";
import { z } from "zod";
dotenv.config();

const envSchema = z.object({
    NODE_ENV: z.union([z.undefined(), z.enum(["development", "production"])]),
    POSTGRES_HOST: z.union([z.undefined(), z.string()]),
    POSTGRES_PORT: z
        .string()
        .regex(/^[0-9]+$/)
        .transform((value) => parseInt(value)),
    POSTGRES_DB: z.string(),
    POSTGRES_USER: z.string(),
    POSTGRES_PASSWORD: z.string(),
    APP_PORT: z.union([
        z.undefined(),
        z
            .string()
            .regex(/^[0-9]+$/)
            .transform((value) => parseInt(value)),
    ]),
    WB_KEY: z.string(),
    WB_MONITOR_TIMEOUT_REQUEST_DATA: z
        .string()
        .regex(/^[0-9]+$/)
        .transform((value) => parseInt(value)),
    WB_MONITOR_TIMEOUT_UPDATE_GOOGLE_SHEETS: z
        .string()
        .regex(/^[0-9]+$/)
        .transform((value) => parseInt(value)),
});

const env = envSchema.parse({
    POSTGRES_HOST: process.env.POSTGRES_HOST,
    POSTGRES_PORT: process.env.POSTGRES_PORT,
    POSTGRES_DB: process.env.POSTGRES_DB,
    POSTGRES_USER: process.env.POSTGRES_USER,
    POSTGRES_PASSWORD: process.env.POSTGRES_PASSWORD,
    NODE_ENV: process.env.NODE_ENV,
    APP_PORT: process.env.APP_PORT,
    WB_KEY: process.env.WB_KEY,
    WB_MONITOR_TIMEOUT_REQUEST_DATA: process.env.WB_MONITOR_TIMEOUT_REQUEST_DATA,
    WB_MONITOR_TIMEOUT_UPDATE_GOOGLE_SHEETS: process.env.WB_MONITOR_TIMEOUT_UPDATE_GOOGLE_SHEETS
});

export default env;
