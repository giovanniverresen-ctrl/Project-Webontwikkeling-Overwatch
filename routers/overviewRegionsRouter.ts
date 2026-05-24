import express from "express";
import { getRegions } from "../mongoDatabase";

export function overviewRegionsRouter(){
    const router = express.Router();

    router.get("/overview2", async (req, res) => {
        let regions = await getRegions();
            const searchRegion : string = typeof req.query.searchRegion === "string" ? req.query.searchRegion : "";
        
            if (searchRegion !== ""){
                const lowerCaseSearchCharacter = searchRegion.toLocaleLowerCase();
                regions = regions.filter(char => char.name.toLocaleLowerCase().startsWith(lowerCaseSearchCharacter));
            }
        
            const sortfieldRegions = typeof req.query.sortfieldRegions === "string" ? req.query.sortfieldRegions : "";
            const sortfieldRegionsDirection = typeof req.query.sortfieldRegionsDirection === "string" ? req.query.sortfieldRegionsDirection : "asc";
        
            regions.sort((a,b) => {
                if (sortfieldRegions === "name") {
                    return sortfieldRegionsDirection === "asc" ? a.name.localeCompare(b.name) : b.name.localeCompare(a.name);
                }
                else if (sortfieldRegions === "country") {
                    return sortfieldRegionsDirection === "asc" ? a.country.localeCompare(b.country) : b.country.localeCompare(a.country);
                }
                else if (sortfieldRegions === "type") {
                    return sortfieldRegionsDirection === "asc" ? a.type.localeCompare(b.type) : b.type.localeCompare(a.type);            
                }
                else {
                    return 0;
                }
            })
            res.render("overview2", {
                regions: regions, 
                searchRegion : searchRegion,
                sortfieldRegions : sortfieldRegions,
                sortfieldRegionsDirection : sortfieldRegionsDirection,
                activePage : "overview2",
            });
    })
    return router;
}