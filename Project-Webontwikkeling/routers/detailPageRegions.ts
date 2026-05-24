import express from "express";
import { getRegionById } from "../mongoDatabase";

export function detailPageRegionRouter(){
    const router = express.Router();
    router.get("/:id/:name", async (req, res) => {
        const id = req.params.id;
        const regionById = await getRegionById(id);

        if (!regionById){
        return res.status(404).send("Region niet gevonden!");
        }
        res.render("detailpagina2", {region : regionById});
    })
    return router;
}