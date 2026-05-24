import express from "express";
import { login, register } from "../mongoDatabase";
import { User } from "../type";


export function loginRouter(){
    const router = express.Router();

    router.get("/login", async (req, res) => {
        if (req.session.user) {
            return res.redirect("/overview");
        }
        res.render("login");
    })

    router.post("/login", async(req, res) => {
    console.log("➡️ Ontvangen formulier data:", req.body);
    const username : string = req.body.username;
    const password : string = req.body.password;
    try {
        const user : User = await login(username, password);
        delete user.password; // Paswoord mag nooit in de sessie
        req.session.user = user;
            
            // Wacht tot de sessie fysiek is opgeslagen voordat we doorsturen
            req.session.save(() => {
                req.session.message = {type: "success", message: "Login succesfull!"}
                res.redirect("/overview");
            });
    } catch (e : any) {
        req.session.message = {type: "error", message: e.message};
        
        req.session.save(() => {
            res.redirect("/login");
        });
    }
});

    // Route om uit te loggen
    router.post("/logout", (req, res) => {
        delete req.session.user; // Verwijder alleen de ingelogde gebruiker
        req.session.message = { type: "success", message: "Je bent succesvol uitgelogd!" };
        
        req.session.save(() => {
            res.redirect("/"); 
        });
    });

    // Route om de registratiepagina te tonen
    router.get("/register", (req, res) => {
        if (req.session.user) {
            return res.redirect("/overview"); // Als je al ingelogd bent, mag je niet registreren
        }
        // We geven standaard 'error: null' mee voor het geval er geen fouten zijn
        res.render("register", { error: null });
    });

    // Route om het registratieformulier te verwerken
    router.post("/register", async (req, res) => {
        const username = req.body.username;
        const password = req.body.password;
        
        try {
            await register(username, password);
            res.redirect("/login"); // Succesvol? Naar de inlogpagina!
        } catch (e: any) {
            console.error("⚠️ Fout bij registreren:", e.message);
            // Niet succesvol (bijv. gebruiker bestaat al)? Toon de pagina opnieuw met een foutmelding
            res.render("register", { error: e.message });
        }
    });

    return router;
}
