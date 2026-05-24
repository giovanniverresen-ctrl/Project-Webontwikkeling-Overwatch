import session, {Session, MemoryStore} from "express-session";
import { User, FlashMessage } from "../type";
import MongoStore from "connect-mongo";
import { url } from "../mongoDatabase"
import { envConfig } from "../config";

const mongoStore = MongoStore.create({
    mongoUrl: url,
    dbName: "Sessions",
    collectionName: "login-express"
});

mongoStore.on("error", (error) => {
    console.error(error);
});

declare module "express-session" {
    export interface SessionData {
        user?: User;
        message?: FlashMessage;
    }
}

export default session({
    secret: envConfig.sessionSecret,
    store: mongoStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
        maxAge: 1000 * 60 * 60 * 24 * 7,
        secure: false,
    }
});