export enum Player {
  HERO = 'X',
  VILLAIN = 'O'
}

export enum GameMode {
  PVP = 'PVP',
  PVE = 'PVE' // Player vs Environment (AI)
}

export type BoardState = (Player | null)[];

export interface WinnerInfo {
  winner: Player | 'DRAW' | null;
  line: number[] | null;
}