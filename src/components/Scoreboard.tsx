import React from 'react';
import { Match } from '../types/cricket';
import { formatOvers } from '../utils/cricketUtils';

interface Props {
  match: Match;
}

export function Scoreboard({ match }: Props) {
  const innings = match.innings;
  const currentInnings = innings[match.currentInnings];

  const displayTeams = () => {
    if (innings.length === 1) {
      return (
        <div className="score-top">
          <div className="team-score">
            <div className="team-name">{match.team1}</div>
            <div className="score-display">{match.team1 === currentInnings.team ? currentInnings.totalRuns + '-' + currentInnings.totalWickets : '-'}</div>           
          </div>
          <div className="divider">vs</div>
          <div className="team-score">
            <div className="team-name">{match.team2}</div>
            <div className="score-display">-</div>
          </div>
        </div>
      );
    }

    return (
      <div className="score-top">
        <div className="team-score">
          <div className="team-name">{innings[0].team}</div>
          <div className="score-display">{innings[0].totalRuns}</div>
          <div className="score-meta">
            W {innings[0].totalWickets} • {formatOvers(innings[0].totalBalls)}
          </div>
        </div>
        <div className="divider">vs</div>
        <div className="team-score">
          <div className="team-name">{innings[1].team}</div>
          <div className="score-display">{innings[1].totalRuns}</div>
          <div className="score-meta">
            W {innings[1].totalWickets} • {formatOvers(innings[1].totalBalls)}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="scoreboard">
      {displayTeams()}
      <div className="innings-info">
        <div className="info-item">
          <div className="info-label">Overs</div>
          <div className="info-value">{formatOvers(currentInnings.totalBalls)}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Runs</div>
          <div className="info-value">{currentInnings.totalRuns}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Wickets</div>
          <div className="info-value">{currentInnings.totalWickets}</div>
        </div>
        <div className="info-item">
          <div className="info-label">Wides</div>
          <div className="info-value">{currentInnings.overs.reduce((sum, over) => sum + over.widesCount, 0)}</div>
        </div>
        <div className="info-item">
          <div className="info-label">No-balls</div>
          <div className="info-value">{currentInnings.overs.reduce((sum, over) => sum + over.noBallsCount, 0)}</div>
        </div>
      </div>
    </div>
  );
}
