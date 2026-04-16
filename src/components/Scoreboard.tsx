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
            <div className="team-name">{match.team1Name}</div>
            <div className="score-display">{match.team1Name === currentInnings.team ? currentInnings.totalRuns + '-' + currentInnings.totalWickets : '-'}</div>           
          </div>
          <div className="divider">vs</div>
          <div className="team-score">
            <div className="team-name">{match.team2Name}</div>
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

  const displayBatsmen = () => {
    return (
      <div className="players-stats-section">
        <h3>Batsmen</h3>
        <table className="stats-table">
          <thead>
            <tr>
              <th>Player</th>
              <th>Runs</th>
              <th>Balls</th>
              <th>SR</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {currentInnings.batsmen.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: '#9ca3af' }}>
                  No batsmen
                </td>
              </tr>
            ) : (
              currentInnings.batsmen.map((batsman) => {
                const strikeRate = batsman.ballsFaced > 0 
                  ? ((batsman.runs / batsman.ballsFaced) * 100).toFixed(2)
                  : '-';
                return (
                  <tr key={batsman.id} className={batsman.isActive ? 'active-player' : ''}>
                    <td>
                      {batsman.name}
                      {batsman.isActive && <span className="active-badge">●</span>}
                    </td>
                    <td>{batsman.runs}</td>
                    <td>{batsman.ballsFaced}</td>
                    <td>{strikeRate}</td>
                    <td>
                      {batsman.isOut ? (
                        <span className="status-out">Out</span>
                      ) : (
                        <span className="status-active">In</span>
                      )}
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>
    );
  };

  const displayBowlers = () => {
    return (
      <div className="players-stats-section">
        <h3>Bowlers</h3>
        <table className="stats-table">
          <thead>
            <tr>
              <th>Player</th>
              <th>Overs</th>
              <th>Runs</th>
              <th>Wickets</th>
              <th>Economy</th>
            </tr>
          </thead>
          <tbody>
            {currentInnings.bowlers.length === 0 ? (
              <tr>
                <td colSpan={5} style={{ textAlign: 'center', color: '#9ca3af' }}>
                  No bowlers
                </td>
              </tr>
            ) : (
              currentInnings.bowlers.map((bowler) => {
                const overs = bowler.overs > 0 ? bowler.overs.toFixed(1) : '-';
                const economy = bowler.overs > 0 
                  ? (bowler.runs / bowler.overs).toFixed(2)
                  : '-';
                return (
                  <tr key={bowler.id} className={bowler.isActive ? 'active-player' : ''}>
                    <td>
                      {bowler.name}
                      {bowler.isActive && <span className="active-badge">●</span>}
                    </td>
                    <td>{overs}</td>
                    <td>{bowler.runs}</td>
                    <td>{bowler.wickets}</td>
                    <td>{economy}</td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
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

      {/* Player Statistics */}
      <div className="players-stats">
        {displayBatsmen()}
        {displayBowlers()}
      </div>
    </div>
  );
}
