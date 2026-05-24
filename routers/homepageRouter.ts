import express from "express";

export function homepageRouter() {
    const router = express.Router();

    router.get("/",(req , res) => {
        res.render("homepage");
    })
    return router;
}