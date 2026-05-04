import fs from "fs";
import path from "path";
import { Team } from "../models/team.js";

const defaultCsvPath = path.resolve(process.cwd(), "..", "teams.csv");

export function loadTeams(): Team[] {
  const csvPath = process.env.TEAM_CSV_PATH || defaultCsvPath;
  const data = fs.readFileSync(csvPath, "utf8");
  const lines = data.split(/\r?\n/).filter((line) => line.trim().length > 0);

  const [, ...rows] = lines;
  const teams: Team[] = [];

  for (const row of rows) {
    const parts = row.split(",").map((part) => part.trim());
    if (parts.length < 3) {
      continue;
    }

    const [name, strengthRaw, league] = parts;
    const strength = Number.parseInt(strengthRaw, 10);
    if (!name || Number.isNaN(strength) || !league) {
      continue;
    }

    teams.push({ name, strength, league });
  }

  return teams;
}
