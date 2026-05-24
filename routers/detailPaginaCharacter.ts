import express from "express";
import { getCharacterById } from "../mongoDatabase";

export function detailPaginaCharacterRouter(){
    const router = express.Router();
    router.get("/:id/:name", async (req, res) => {
        const id = req.params.id;
        const characterById = await getCharacterById(id);

        if (!characterById){
        return res.status(404).send("Region niet gevonden!");
        }
        res.render("detailpagina", {character : characterById});
    })
    return router;
}