import express from "express";
import { getCharacterById, updateCharacter } from "../mongoDatabase";

export function updateCharacterRouter(){
    const router = express.Router();
    
    router.get("/update/:id/:name", async (req, res) => {
        if (req.session.user?.role !== "ADMIN") {
            return res.status(403).send("Toegang geweigerd: Alleen admins mogen karakters updaten.");
        }

        const id = req.params.id;
        const characterById = await getCharacterById(id);

        if (!characterById){
        return res.status(404).send("character not found!");
        }

        res.render("update", {character : characterById});
    })

    router.post("/update/:id/:name", async (req,res) => {
        if (req.session.user?.role !== "ADMIN") {
            return res.status(403).send("Toegang geweigerd: Alleen admins mogen karakters updaten.");
        }

        try {
            const id = req.params.id;
            const updateFieldsCharacter = {
                alias: req.body.alias,
                base_hp: req.body.base_hp,
                role : req.body.role
            }
            await updateCharacter(id, updateFieldsCharacter);
            res.redirect("/overview");
        } catch (error){
            console.error("Fout in de POST route:", error);
            res.status(500).send("Er is een fout opgetreden bij het bijwerken.");
        }
    })
    return router;
}