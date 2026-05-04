import { Request, Response } from "express";
import { simulateCareer } from "../services/careerService.js";
import { Position } from "../models/player.js";

const allowedPositions: Position[] = ["Forward", "Midfielder", "Defender", "Goalkeeper"];

export function simulateCareerHandler(req: Request, res: Response): void {
  const name = typeof req.body?.name === "string" && req.body.name.trim() ? req.body.name.trim() : "Alex";
  const position = allowedPositions.includes(req.body?.position) ? req.body.position : "Forward";
  const maxYearsRaw = Number.parseInt(req.body?.maxYears, 10);
  const maxYears = Number.isNaN(maxYearsRaw) ? 20 : Math.min(Math.max(maxYearsRaw, 1), 24);
  const nationality =
    typeof req.body?.nationality === "string" && req.body.nationality.trim()
      ? req.body.nationality.trim()
      : "United States";

  const result = simulateCareer(name, position, maxYears, nationality);
  res.json(result);
}
