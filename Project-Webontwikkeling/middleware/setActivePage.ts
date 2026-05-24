import { Request, Response, NextFunction } from "express";

export function setActivePage(req: Request, res: Response, next: NextFunction) {
    // Haal het eerste teken weg (bijvoorbeeld: /overview wordt overview)
    res.locals.activePage = req.path.substring(1);
    next();
}