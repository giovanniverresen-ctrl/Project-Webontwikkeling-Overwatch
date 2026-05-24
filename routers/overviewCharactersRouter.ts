import express from "express";
import { getCharacters } from "../mongoDatabase";

export function overviewCharactersRouter(){
    const router = express.Router();

    router.get("/overview", async (req, res) => {
        let characters = await getCharacters();

        // Search for the characters //
        const searchCharacter : string = typeof req.query.searchCharacter === "string" ? req.query.searchCharacter : "";
        if (searchCharacter !== ""){
            const lowerCaseSearchCharacter = searchCharacter.toLocaleLowerCase();
            characters = characters.filter(char => char.alias.toLocaleLowerCase().startsWith(lowerCaseSearchCharacter));
        }

        // sort chracters,home_region_name and release_date //
        const sortfieldCharacters = typeof req.query.sortfieldCharacters === "string" ? req.query.sortfieldCharacters : "";
        const sortfieldCharactersDirection = typeof req.query.sortfieldCharactersDirection === "string" ? req.query.sortfieldCharactersDirection : "asc";

        characters.sort((a,z) => {
            if (sortfieldCharacters === "alias"){
                return sortfieldCharactersDirection === "asc" ? a.alias.localeCompare(z.alias) : z.alias.localeCompare(a.alias);
            }
            else if (sortfieldCharacters === "home_region.name"){
                return sortfieldCharactersDirection === "asc" ? a.home_region.name.localeCompare(z.home_region.name) : z.home_region.name.localeCompare(a.home_region.name);
            
            }
            else if (sortfieldCharacters === "release_date"){
                return sortfieldCharactersDirection === "asc" ? new Date(a.release_date).getTime() - new Date(z.release_date).getTime() : new Date(z.release_date).getTime() - new Date(a.release_date).getTime();
            }
            else {
                return 0;
            }
        })
        res.render("overview", {
            characters : characters,
            searchCharacter : searchCharacter,
            sortfieldCharacters : sortfieldCharacters,
            sortfieldCharactersDirection : sortfieldCharactersDirection,
            activePage : "overview"
        })
    })

    return router;
}