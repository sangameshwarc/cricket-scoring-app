export type CricketFormat = 'T20' | 'ODI' | 'TEST';

export interface Player {
  id: string;
  name: string;
  jerseyNumber?: number;
}

export interface Batsman extends Player {
  runs: number;
  ballsFaced: number;
  dismissal?: string;
  dismissalType?: string;
  isActive: boolean;
  isOut: boolean;
}

export interface Bowler extends Player {
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  isActive: boolean;
}

export interface Team {
  name: string;
  players: Player[];
}

export type DismissalType = 
  | 'LBW' 
  | 'Caught' 
  | 'Bowled' 
  | 'Stumped' 
  | 'Run Out' 
  | 'Hit Wicket' 
  | 'Timed Out' 
  | 'Handling the Ball';

export interface Ball {
  ballNumber: number;
  runs: number;
  isWide: boolean;
  isNoBall: boolean;
  isDismissal: boolean;
  dismissalType?: DismissalType;
  batsmanDismissed?: string;
  bowlerId: string;
  batsmanId: string;
  bowlerName: string;
  batsmanName: string;
}

export interface Over {
  overNumber: number;
  balls: Ball[];
  totalRuns: number;
  widesCount: number;
  noBallsCount: number;
}

export interface Innings {
  inningsNumber: number;
  team: string;
  batsmen: Batsman[];
  bowlers: Bowler[];
  overs: Over[];
  totalRuns: number;
  totalWickets: number;
  completed: boolean;
  allOut: boolean;
  totalBalls: number;
  currentBatsmanId?: string;
  currentBowlerId?: string;
}

export interface Match {
  id: string;
  team1Name: string;
  team2Name: string;
  team1: Team;
  team2: Team;
  format: CricketFormat;
  tossWinner: string;
  innings: Innings[];
  currentInnings: number;
  status: 'setup' | 'in_progress' | 'completed';
  winner?: string;
}

export interface GameState {
  match: Match | null;
  currentBallData: {
    runs: number;
    isWide: boolean;
    isNoBall: boolean;
    isDismissal: boolean;
    dismissalType?: DismissalType;
  };
}
