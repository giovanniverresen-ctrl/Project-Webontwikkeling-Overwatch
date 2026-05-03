import express from "express";
import path from "path";
import { getCharacters, getRegions, getCharacterById, getRegionById, connect, updateCharacter } from "./mongoDatabase";
import { envConfig } from "./config";

const app = express();
const port = envConfig.port;
app.set("view engine", "ejs");
app.set('views', path.join(__dirname, "views"));
app.set("port", port);

// werken met body met postman //
app.use(express.json());
// werken met body met formulier //
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));
app.use((req, res, next) => {
    res.locals.activePage = "";
    res.locals.searchCharacter = "";
    res.locals.searchRegion = "";

    next();
})

// homepage pagina renderen //
app.get("/", (req, res) => {
    res.render("homepage");
});


// overview pagina renderen met de characters //
app.get("/overview", async (req, res) => {
    let dataCharacters = await getCharacters();
    const searchCharacter : string = typeof req.query.searchCharacter === "string" ? req.query.searchCharacter : "";

    if (searchCharacter !== ""){
        const lowerCaseSearchCharacter = searchCharacter.toLocaleLowerCase();
        dataCharacters = dataCharacters.filter(char => char.alias.toLocaleLowerCase().startsWith(lowerCaseSearchCharacter));
    }

    const sortfieldCharacters = typeof req.query.sortfieldCharacters === "string" ? req.query.sortfieldCharacters : "";
    const sortfieldCharactersDirection = typeof req.query.sortfieldCharactersDirection === "string" ? req.query.sortfieldCharactersDirection : "asc";

    dataCharacters.sort((a,b) => {
        if (sortfieldCharacters === "alias") {
            return sortfieldCharactersDirection === "asc" ? a.alias.localeCompare(b.alias) : b.alias.localeCompare(a.alias);
        }
        else if (sortfieldCharacters === "home_region.name") {
            return sortfieldCharactersDirection === "asc" ? a.home_region.name.localeCompare(b.home_region.name) : b.home_region.name.localeCompare(a.home_region.name);
        }
        else if (sortfieldCharacters === "release_date") {
            return sortfieldCharactersDirection === "asc" ? new Date(a.release_date).getTime() - new Date(b.release_date).getTime() : new Date(b.release_date).getTime() - new Date(a.release_date).getTime();
        }
        else {
            return 0;
        }
    })

    res.render("overview", {
        characters: dataCharacters, 
        activePage : "overview", 
        searchCharacter : searchCharacter,
        sortfieldCharacters : sortfieldCharacters,
        sortfieldCharactersDirection : sortfieldCharactersDirection
    });
});

// detailc pagina renderen als ze op de naam van de region drukken op overview //
app.get("/overview2/:id/:name", async (req, res) => {
    const id = req.params.id;
    const name = req.params.name;
    const regionById = await getRegionById(id);

    if (!regionById){
        return res.status(404).send("Region niet gevonden!");
    }

    res.render("detailpagina2", {
        region : regionById
    });
})

// overview pagina renderen met de regions //
app.get("/overview2", async (req, res) => {
    let dataRegions = await getRegions();
    const searchRegion : string = typeof req.query.searchRegion === "string" ? req.query.searchRegion : "";

    if (searchRegion !== ""){
        const lowerCaseSearchCharacter = searchRegion.toLocaleLowerCase();
        dataRegions = dataRegions.filter(char => char.name.toLocaleLowerCase().startsWith(lowerCaseSearchCharacter));
    }

    const sortfieldRegions = typeof req.query.sortfieldRegions === "string" ? req.query.sortfieldRegions : "";
    const sortfieldRegionsDirection = typeof req.query.sortfieldRegionsDirection === "string" ? req.query.sortfieldRegionsDirection : "asc";

    dataRegions.sort((a,b) => {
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
        regions: dataRegions, 
        activePage : "overview2",
        searchRegion : searchRegion,
        sortfieldRegions : sortfieldRegions,
        sortfieldRegionsDirection : sortfieldRegionsDirection
    });
})

// detailc pagina renderen als ze op de naam van de character drukken op overview //
app.get("/overview/:id/:alias", async (req, res) => {
    const id = req.params.id;
    const name = req.params.alias;
    const characterById = await getCharacterById(id);

    if (!characterById){
        return res.status(404).send("Karakter niet gevonden!");
    }

    res.render("detailpagina",{ character : characterById});
});

app.get("/character=:name/:id/update", async (req, res) => {
    const id = req.params.id;
    const characterById = await getCharacterById(id);

    if (!characterById) {
        return res.status(404).send("Character not found!");
    }

    res.render('update', {character : characterById});
})

app.post("/character=:name/:id/update", async (req, res) => {
    try {
        const updatedCharacter = {
            id: req.params.id,
            alias: req.body.alias,
            base_hp: req.body.base_hp,
            role : req.body.role
        }

        await updateCharacter(updatedCharacter);
        res.redirect("/overview");
    } catch (error) {
        console.error("Fout in de POST route:", error);
        res.status(500).send("Er is een fout opgetreden bij het bijwerken.");
    }
})

app.listen(app.get("port"), async() => {
    await connect();
    console.log(`[server]: Server is running at http://localhost:${port}/overview`);
});