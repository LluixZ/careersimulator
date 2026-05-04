export type Position = "Forward" | "Midfielder" | "Defender" | "Goalkeeper";

export interface PlayerState {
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
}

export class Player {
  public name: string;
  public position: Position;
  public team: string | null = null;
  public league: string | null = null;
  public nationality: string | null = null;
  public teams: string[] = [];
  public age = 17;
  public titles: string[] = [];
  public games = 0;
  public goals = 0;

  constructor(name: string, position: Position, nationality: string) {
    this.name = name;
    this.position = position;
    this.nationality = nationality;
  }

  toState(): PlayerState {
    return {
      name: this.name,
      position: this.position,
      team: this.team,
      league: this.league,
      nationality: this.nationality,
      teams: [...this.teams],
      age: this.age,
      titles: [...this.titles],
      games: this.games,
      goals: this.goals
    };
  }
}
