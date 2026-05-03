import dotenv from "dotenv";
import { z } from "zod";

// Laad de .env file in
dotenv.config();

const envSchema = z.object({
    MONGO_FIRST_PART_URL: z.string().min(1, "Firt part of the url is missing!"),
    MONGO_LAST_PART_URL: z.string().min(1, "Second part of the url is missing!"),
    MONGO_USERNAME: z.string().min(1, "Username is missing!"),
    MONGO_PASSWORD : z.string().min(1, "Password is missing!"),
    PORT: z.coerce.number().default(3000)
});

// Controleer de process.env tegen jouw schema //
const env = envSchema.safeParse(process.env);

if (!env.success) {
    console.error("Ongeldige of ontbrekende .env variable!");
    console.error(env.error.issues);
    process.exit(1);
}

export const envConfig = {
    mongoUrlFirstPart: env.data.MONGO_FIRST_PART_URL,
    mongoUrlLastPart: env.data.MONGO_LAST_PART_URL,
    mongoUser: env.data.MONGO_USERNAME,
    mongoPassword: env.data.MONGO_PASSWORD,
    port: env.data.PORT
}