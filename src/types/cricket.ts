export type CricketFormat = 'T20' | 'ODI' | 'TEST';

export interface Batsman {
  id: string;
  name: string;
  runs: number;
  ballsFaced: number;
  dismissal?: string;
  dismissalType?: string;
}

export interface Bowler {
  id: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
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
  bowler: string;
  batsman: string;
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
}

export interface Match {
  id: string;
  team1: string;
  team2: string;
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
