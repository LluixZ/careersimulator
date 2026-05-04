import { Player, Position } from "../models/player.js";
import { Team } from "../models/team.js";
import { loadTeams } from "./teamService.js";
import { Nation } from "../models/nation.js";
import { loadNations } from "./nationService.js";

export interface CareerLog {
  year: number;
  age: number;
  team: string;
  league: string;
  position: number;
  titleWon: boolean;
  nationalTeam?: string;
}

export interface CareerResult {
  player: ReturnType<Player["toState"]>;
  yearsPlayed: number;
  logs: CareerLog[];
}

const TRANSFER_CHANCE = 0.2;

function pickRandomTeam(teams: Team[], currentTeam: string | null): Team {
  const available = teams.filter((team) => team.name !== currentTeam);
  const pool = available.length > 0 ? available : teams;
  return pool[Math.floor(Math.random() * pool.length)];
}

function nationalTeamTitleRace(nationalTeam: string, strength: number): {titleWon: boolean } {
    const randomVar = Math.random() * 30 - 15;
    const adjustedStrength = strength + randomVar;
    const titleWon = adjustedStrength > 85 && Math.random() < 0.5;
    return { titleWon };
}

function titleRace(league: string, strength: number): { position: number; titleWon: boolean } {
  const randomVar = Math.random() * 30 - 15;
  const adjustedStrength = strength + randomVar;
  const position = Math.max(1, Math.min(20, Math.floor(20 - (adjustedStrength / 100) * 19)));
  return { position, titleWon: position === 1 };
}

function simulateStats(player: Player): void {
  player.games = Math.floor(Math.random() * (1000 - 200 + 1)) + 200;
  player.goals = Math.floor(Math.random() * (player.games + 1));

  if (player.position === "Forward") {
    player.goals = Math.round(player.goals * (1.1 + Math.random() * 0.4));
  }

  if (player.position === "Goalkeeper") {
    player.goals = 0;
  }
}

export function simulateCareer(name: string, position: Position, maxYears = 20, nationality: string): CareerResult {
  const teams = loadTeams();
  const nations = loadNations();
  const player = new Player(name, position, nationality);

  let yearsPlayed = 0;
  const logs: CareerLog[] = [];

  let currentTeam = pickRandomTeam(teams, null);
  player.team = currentTeam.name;
  player.league = currentTeam.league;
  player.teams.push(currentTeam.name);

  while (yearsPlayed < maxYears) {
    player.age += 1;
    yearsPlayed += 1;

    const teamData = teams.find((team) => team.name === player.team);
    const strength = teamData ? teamData.strength : 70;
    const nationData = nations.find((n) => n.name === player.nationality);
    const nationalStrength = nationData ? nationData.strength : 70;
    const eligibleForWorldCup = nationData?.worldCup ?? false;

    if (eligibleForWorldCup && yearsPlayed % 4 === 0) {
      const { titleWon } = nationalTeamTitleRace(player.nationality ?? "", nationalStrength);
      if (titleWon) {
        player.titles.push("World Cup");
      }
      logs.push({
        year: yearsPlayed,
        age: player.age,
        team: player.nationality ?? "",
        league: "World Cup",
        position: 0,
        titleWon,
        nationalTeam: player.nationality ?? ""
      });
    }

    const { position: leaguePosition, titleWon } = titleRace(player.league ?? "", strength);
    if (titleWon && player.league) {
      player.titles.push(player.league);
    }

    logs.push({
      year: yearsPlayed,
      age: player.age,
      team: player.team ?? "",
      league: player.league ?? "",
      position: leaguePosition,
      titleWon
    });

    if (Math.random() < TRANSFER_CHANCE) {
      currentTeam = pickRandomTeam(teams, player.team);
      player.team = currentTeam.name;
      player.league = currentTeam.league;
      player.teams.push(currentTeam.name);
    }
  }

  simulateStats(player);

  return {
    player: player.toState(),
    yearsPlayed,
    logs
  };
}
