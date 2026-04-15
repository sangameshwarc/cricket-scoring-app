import { useState, useCallback } from 'react';
import {
  Match,
  Innings,
  Ball,
  Over,
  DismissalType,
  CricketFormat,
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
    (team1: string, team2: string, format: CricketFormat, tossWinner: string) => {
      const newMatch = createInitialMatch(team1, team2, format, tossWinner);
      setMatch(newMatch);
      setHistory([]);
    },
    []
  );

  const addBall = useCallback(
    (runs: number, isWide: boolean, isNoBall: boolean, isDismissal: boolean, dismissalType?: DismissalType) => {
      if (!match) return;

      setHistory([...history, JSON.parse(JSON.stringify(match))]);

      setMatch((prevMatch) => {
        if (!prevMatch) return null;

        const newMatch = JSON.parse(JSON.stringify(prevMatch)) as Match;
        const currentInnings = newMatch.innings[newMatch.currentInnings];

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
          bowler: 'Bowler',
          batsman: 'Batsman',
        };

        currentOver.balls.push(ball);
        currentOver.totalRuns += runs;
        currentInnings.totalRuns += totalRunsToAdd;
        currentInnings.totalBalls += isWide || isNoBall ? 0 : 1;

        if (isDismissal && dismissalType) {
          currentInnings.totalWickets++;
          if (currentInnings.totalWickets >= 10) {
            currentInnings.allOut = true;
            currentInnings.completed = true;

            if (newMatch.innings.length === 1) {
              const bowlingTeam = newMatch.team1 === currentInnings.team ? newMatch.team2 : newMatch.team1;
              newMatch.innings.push(createInitialInnings(2, bowlingTeam));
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
            const bowlingTeam = newMatch.team1 === currentInnings.team ? newMatch.team2 : newMatch.team1;
            newMatch.innings.push(createInitialInnings(2, bowlingTeam));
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
    moveToSecondInnings,
    undo,
    endInnings,
    canUndo: history.length > 0,
  };
}
