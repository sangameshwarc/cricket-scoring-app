import { useState, useCallback } from 'react';
import {
  Match,
  Innings,
  Ball,
  Over,
  DismissalType,
  CricketFormat,
  Player,
} from '../types/cricket';
import {
  createInitialInnings,
  getMaxOvers,
  formatOvers,
  createInitialMatch,
} from '../utils/cricketUtils';

export function useCricketGame() {
  const [match, setMatch] = useState<Match | null>(null);
  const [history, setHistory] = useState<Match[]>([]);

  const startMatch = useCallback(
    (
      team1Name: string,
      team2Name: string,
      format: CricketFormat,
      tossWinner: string,
      team1Players: Player[] = [],
      team2Players: Player[] = []
    ) => {
      const newMatch = createInitialMatch(team1Name, team2Name, format, tossWinner, team1Players, team2Players);
      setMatch(newMatch);
      setHistory([]);
    },
    []
  );

  const setActiveBatsman = useCallback(
    (batsmanId: string) => {
      setMatch((prevMatch) => {
        if (!prevMatch) return null;
        const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
        const currentInnings = newMatch.innings[newMatch.currentInnings];
        
        // Deactivate previous batsman
        currentInnings.batsmen.forEach(b => b.isActive = false);
        
        // Activate new batsman
        const batsman = currentInnings.batsmen.find(b => b.id === batsmanId);
        if (batsman) {
          batsman.isActive = true;
          currentInnings.currentBatsmanId = batsmanId;
        }
        
        return newMatch;
      });
    },
    []
  );

  const setActiveBowler = useCallback(
    (bowlerId: string) => {
      setMatch((prevMatch) => {
        if (!prevMatch) return null;
        const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
        const currentInnings = newMatch.innings[newMatch.currentInnings];
        
        // Deactivate previous bowler
        currentInnings.bowlers.forEach(b => b.isActive = false);
        
        // Activate new bowler
        const bowler = currentInnings.bowlers.find(b => b.id === bowlerId);
        if (bowler) {
          bowler.isActive = true;
          currentInnings.currentBowlerId = bowlerId;
        }
        
        return newMatch;
      });
    },
    []
  );

  const addBall = useCallback(
    (
      runs: number,
      isWide: boolean,
      isNoBall: boolean,
      isDismissal: boolean,
      dismissalType?: DismissalType,
      batsmanId?: string,
      bowlerId?: string
    ) => {
      if (!match) return;

      setHistory([...history, JSON.parse(JSON.stringify(match))]);

      setMatch((prevMatch) => {
        if (!prevMatch) return null;

        const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
        const currentInnings = newMatch.innings[newMatch.currentInnings];

        // Get active players or use provided IDs
        const activeBatsman = batsmanId 
          ? currentInnings.batsmen.find(b => b.id === batsmanId)
          : currentInnings.batsmen.find(b => b.isActive);
        
        const activeBowler = bowlerId 
          ? currentInnings.bowlers.find(b => b.id === bowlerId)
          : currentInnings.bowlers.find(b => b.isActive);

        if (!activeBatsman || !activeBowler) return newMatch;

        const ballNumber = currentInnings.totalBalls + 1;
        let overNumber = Math.floor((ballNumber - 1) / 6);

        if (!currentInnings.overs[overNumber]) {
          currentInnings.overs[overNumber] = {
            overNumber: overNumber + 1,
            balls: [],
            totalRuns: 0,
            widesCount: 0,
            noBallsCount: 0,
          };
        }

        const currentOver = currentInnings.overs[overNumber];

        let totalRunsToAdd = runs;
        if (isWide) {
          currentOver.widesCount++;
          totalRunsToAdd += 1;
        }
        if (isNoBall) {
          currentOver.noBallsCount++;
          totalRunsToAdd += 1;
        }

        const ball: Ball = {
          ballNumber,
          runs,
          isWide,
          isNoBall,
          isDismissal,
          dismissalType,
          batsmanId: activeBatsman.id,
          bowlerId: activeBowler.id,
          batsmanName: activeBatsman.name,
          bowlerName: activeBowler.name,
        };

        // Update batsman stats
        if (!isWide && !isNoBall) {
          activeBatsman.ballsFaced++;
        }
        activeBatsman.runs += runs;

        // Update bowler stats
        if (!isWide && !isNoBall) {
          activeBowler.overs = Math.floor((currentOver.overNumber - 1) * 6 + currentOver.balls.length) / 6;
        }
        activeBowler.runs += totalRunsToAdd;

        currentOver.balls.push(ball);
        currentOver.totalRuns += runs;
        currentInnings.totalRuns += totalRunsToAdd;
        currentInnings.totalBalls += isWide || isNoBall ? 0 : 1;

        if (isDismissal && dismissalType) {
          activeBatsman.isOut = true;
          activeBatsman.dismissalType = dismissalType;
          activeBatsman.isActive = false;
          activeBowler.wickets++;
          currentInnings.totalWickets++;
          
          if (currentInnings.totalWickets >= 10) {
            currentInnings.allOut = true;
            currentInnings.completed = true;

            if (newMatch.innings.length === 1) {
              const bowlingTeamName = newMatch.team1Name === currentInnings.team ? newMatch.team2Name : newMatch.team1Name;
              const bowlingTeam = newMatch.team1Name === currentInnings.team ? newMatch.team2 : newMatch.team1;
              newMatch.innings.push(createInitialInnings(2, bowlingTeamName, bowlingTeam.players));
            } else {
              newMatch.status = 'completed';
            }
          }
        }

        const maxOvers = getMaxOvers(newMatch.format);
        const maxBalls = maxOvers * 6;
        const currentBalls = currentInnings.totalBalls;

        if (currentBalls >= maxBalls && !currentInnings.allOut) {
          currentInnings.completed = true;

          if (newMatch.innings.length === 1) {
            const bowlingTeamName = newMatch.team1Name === currentInnings.team ? newMatch.team2Name : newMatch.team1Name;
            const bowlingTeam = newMatch.team1Name === currentInnings.team ? newMatch.team2 : newMatch.team1;
            newMatch.innings.push(createInitialInnings(2, bowlingTeamName, bowlingTeam.players));
          } else {
            newMatch.status = 'completed';
          }
        }

        return newMatch;
      });
    },
    [match, history]
  );

  const moveToSecondInnings = useCallback(() => {
    if (!match || match.innings.length < 2) return;

    setMatch((prevMatch) => {
      if (!prevMatch) return null;
      const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
      newMatch.currentInnings = 1;
      return newMatch;
    });
  }, [match]);

  const undo = useCallback(() => {
    if (history.length > 0) {
      const previousState = history[history.length - 1];
      setMatch(JSON.parse(JSON.stringify(previousState)));
      setHistory(history.slice(0, -1));
    }
  }, [history]);

  const endInnings = useCallback(() => {
    if (!match) return;

    if (match.innings.length === 1) {
      moveToSecondInnings();
    } else {
      setMatch((prevMatch) => {
        if (!prevMatch) return null;
        const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
        newMatch.status = 'completed';
        return newMatch;
      });
    }
  }, [match, moveToSecondInnings]);

  return {
    match,
    startMatch,
    addBall,
    setActiveBatsman,
    setActiveBowler,
    moveToSecondInnings,
    undo,
    endInnings,
    canUndo: history.length > 0,
  };
}
