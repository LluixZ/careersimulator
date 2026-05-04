import { Request, Response } from "express";
import { loadNations } from "../services/nationService.js";

export function listNationsHandler(_req: Request, res: Response): void {
  const nations = loadNations();
  res.json(
    nations.map((nation) => ({
      name: nation.name,
      worldCup: nation.worldCup
    }))
  );
}
