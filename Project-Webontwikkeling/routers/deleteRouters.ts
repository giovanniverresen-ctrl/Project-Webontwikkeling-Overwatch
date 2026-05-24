import express from "express";
import { deleteCharacter } from "../mongoDatabase";

export function deleteCharacterRouter() {
    const router = express.Router();

    router.post("/delete/:id/:name", async (req,res) => {
        if (req.session.user?.role !== "ADMIN") {
            return res.status(403).send("Toegang geweigerd: Alleen admins mogen karakters verwijderen.");
        }

        const id = req.params.id;
        await deleteCharacter(id);
        res.redirect("/overview");
    })
    return router;
}