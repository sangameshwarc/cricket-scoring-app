import { Match, Innings, CricketFormat, Team, Batsman, Bowler, Player } from '../types/cricket';

export function getMaxOvers(format: CricketFormat): number {
  switch (format) {
    case 'T20':
      return 20;
    case 'ODI':
      return 50;
    case 'TEST':
      return 450;
    default:
      return 20;
  }
}

export function createInitialInnings(
  inningsNumber: number,
  team: string,
  teamPlayers: Player[] = []
): Innings {
  const batsmen: Batsman[] = teamPlayers.map((player) => ({
    id: player.id,
    name: player.name,
    jerseyNumber: player.jerseyNumber,
    runs: 0,
    ballsFaced: 0,
    isActive: false,
    isOut: false,
  }));

  const bowlers: Bowler[] = teamPlayers.map((player) => ({
    id: player.id,
    name: player.name,
    jerseyNumber: player.jerseyNumber,
    overs: 0,
    maidens: 0,
    runs: 0,
    wickets: 0,
    isActive: false,
  }));

  return {
    inningsNumber,
    team,
    batsmen,
    bowlers,
    overs: [],
    totalRuns: 0,
    totalWickets: 0,
    completed: false,
    allOut: false,
    totalBalls: 0,
  };
}

export function createTeam(name: string, players: Player[]): Team {
  return {
    name,
    players,
  };
}

export function createInitialMatch(
  team1Name: string,
  team2Name: string,
  format: CricketFormat,
  tossWinner: string,
  team1Players: Player[] = [],
  team2Players: Player[] = []
): Match {
  const team1BattingFirst = tossWinner === team1Name;
  const battingTeam = team1BattingFirst ? team1Name : team2Name;
  const battingTeamPlayers = team1BattingFirst ? team1Players : team2Players;

  const team1 = createTeam(team1Name, team1Players);
  const team2 = createTeam(team2Name, team2Players);

  return {
    id: `match_${Date.now()}`,
    team1Name,
    team2Name,
    team1,
    team2,
    format,
    tossWinner,
    innings: [createInitialInnings(1, battingTeam, battingTeamPlayers)],
    currentInnings: 0,
    status: 'in_progress',
  };
}

export function formatOvers(totalBalls: number): string {
  const overs = Math.floor(totalBalls / 6);
  const balls = totalBalls % 6;
  return `${overs}.${balls}`;
}

export function isMatchComplete(match: Match, format: CricketFormat): boolean {
  const maxOvers = getMaxOvers(format);
  const maxBalls = maxOvers * 6;

  if (match.innings.length < 2) {
    const inningsOvers = match.innings[match.currentInnings].totalBalls;
    return (
      inningsOvers >= maxBalls ||
      match.innings[match.currentInnings].allOut
    );
  }

  // Second innings logic
  const firstInningsRuns = match.innings[0].totalRuns;
  const secondInningsRuns = match.innings[1].totalRuns;
  const secondInningsBalls = match.innings[1].totalBalls;

  return (
    secondInningsBalls >= maxBalls ||
    match.innings[1].allOut ||
    secondInningsRuns > firstInningsRuns
  );
}

export function determineWinner(match: Match): string | null {
  if (match.innings.length < 2) return null;

  const firstInnings = match.innings[0];
  const secondInnings = match.innings[1];

  if (secondInnings.totalRuns > firstInnings.totalRuns) {
    return secondInnings.team;
  } else if (firstInnings.totalRuns > secondInnings.totalRuns) {
    return firstInnings.team;
  }
  return 'Tie';
}
