import fs from "fs";
import path from "path";
import { Nation } from "../models/nation.js";

const defaultCsvPath = path.resolve(process.cwd(), "..", "nations.csv");

export function loadNations(): Nation[] {
    const csvPath = process.env.NATION_CSV_PATH || defaultCsvPath;
    const data = fs.readFileSync(csvPath, "utf8");
    const lines = data.split(/\r?\n/).filter((line) => line.trim().length > 0);

    const [, ...rows] = lines;
    const nations: Nation[] = [];

    for (const row of rows) {
        const parts = row.split(",").map((part) => part.trim());
        if (parts.length < 4) {
            continue;
        }

        const [name, strengthRaw, continent, worldCupRaw] = parts;
        const strength = Number.parseInt(strengthRaw, 10);
        if (!name || Number.isNaN(strength) || !continent || !worldCupRaw) {
            continue;
        }

        nations.push({
            name,
            strength,
            continent,
            worldCup: worldCupRaw.toLowerCase() === "yes"
        });
    }

    return nations;
}
