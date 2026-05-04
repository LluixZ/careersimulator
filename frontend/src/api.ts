export type Position = "Forward" | "Midfielder" | "Defender" | "Goalkeeper";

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
  player: {
    name: string;
    position: Position;
    team: string | null;
    league: string | null;
    nationality: string | null;
    teams: string[];
    age: number;
    titles: string[];
    games: number;
    goals: number;
  };
  yearsPlayed: number;
  logs: CareerLog[];
}

export interface SimulatePayload {
  name: string;
  position: Position;
  maxYears: number;
  nationality: string;
}

export interface NationOption {
  name: string;
  worldCup: boolean;
}

export async function simulateCareer(payload: SimulatePayload): Promise<CareerResult> {
  const response = await fetch("/api/simulate", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload)
  });

  if (!response.ok) {
    throw new Error("Failed to simulate career");
  }

  return response.json();
}

export async function fetchNations(): Promise<NationOption[]> {
  const response = await fetch("/api/nations");

  if (!response.ok) {
    throw new Error("Failed to load nations");
  }

  return response.json();
}
