import React from 'react';
import { Match } from '../types/cricket';
import { formatOvers, determineWinner } from '../utils/cricketUtils';

interface Props {
  match: Match;
  onNewMatch: () => void;
}

export function MatchSummary({ match, onNewMatch }: Props) {
  const winner = determineWinner(match);

  const Scorecards = () => {
    return (
      <div style={{ marginTop: '30px' }}>
        {match.innings.map((innings, idx) => (
          <div key={idx} style={{ marginBottom: '30px' }}>
            <h3 style={{ marginBottom: '15px', fontSize: '1.1rem', color: '#1f2937' }}>
              {innings.team} - {innings.totalRuns}/{innings.totalWickets} ({formatOvers(innings.totalBalls)})
            </h3>
            
            {/* Batsmen Stats */}
            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '10px', color: '#374151' }}>Batsmen</h4>
              <table className="scorecard-table">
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
                  {innings.batsmen.map((batsman) => {
                    const sr = batsman.ballsFaced > 0 
                      ? ((batsman.runs / batsman.ballsFaced) * 100).toFixed(2)
                      : '-';
                    return (
                      <tr key={batsman.id}>
                        <td>{batsman.name}</td>
                        <td>{batsman.runs}</td>
                        <td>{batsman.ballsFaced}</td>
                        <td>{sr}</td>
                        <td>{batsman.isOut ? 'Out' : 'Not Out'}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Bowlers Stats */}
            <div>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '10px', color: '#374151' }}>Bowlers</h4>
              <table className="scorecard-table">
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
                  {innings.bowlers.map((bowler) => {
                    const overs = bowler.overs > 0 ? bowler.overs.toFixed(1) : '-';
                    const economy = bowler.overs > 0 
                      ? (bowler.runs / bowler.overs).toFixed(2)
                      : '-';
                    return (
                      <tr key={bowler.id}>
                        <td>{bowler.name}</td>
                        <td>{overs}</td>
                        <td>{bowler.runs}</td>
                        <td>{bowler.wickets}</td>
                        <td>{economy}</td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            {/* Over-by-Over */}
            <div style={{ marginTop: '20px' }}>
              <h4 style={{ fontSize: '0.95rem', marginBottom: '10px', color: '#374151' }}>Over-by-Over</h4>
              <table className="scorecard-table">
                <thead>
                  <tr>
                    <th>Over</th>
                    <th>Runs</th>
                    <th>Wickets</th>
                    <th>Wides</th>
                    <th>No-balls</th>
                  </tr>
                </thead>
                <tbody>
                  {innings.overs.map((over) => (
                    <tr key={over.overNumber}>
                      <td>{over.overNumber}</td>
                      <td>{over.totalRuns}</td>
                      <td>{over.balls.filter(b => b.isDismissal).length}</td>
                      <td>{over.widesCount}</td>
                      <td>{over.noBallsCount}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🏏 Match Summary</h1>
      </div>
      <div className="content">
        <div className="summary">
          {match.status === 'completed' && (
            <div
              style={{
                padding: '20px',
                marginBottom: '20px',
                background:
                  winner === 'Tie'
                    ? '#fef3c7'
                    : `linear-gradient(135deg, #d1fae5 0%, #a7f3d0 100%)`,
                borderRadius: '8px',
                border: `2px solid ${winner === 'Tie' ? '#f59e0b' : '#10b981'}`,
                textAlign: 'center',
              }}
            >
              <h2 style={{ color: winner === 'Tie' ? '#92400e' : '#065f46', marginBottom: '10px' }}>
                {winner === 'Tie' ? '🤝 Match Tied!' : `🎉 ${winner} Won!`}
              </h2>
              <p style={{ color: winner === 'Tie' ? '#b45309' : '#047857', fontSize: '0.95rem' }}>
                {match.innings[0].team}: {match.innings[0].totalRuns}/{match.innings[0].totalWickets}
              </p>
              <p style={{ color: winner === 'Tie' ? '#b45309' : '#047857', fontSize: '0.95rem' }}>
                {match.innings[1].team}: {match.innings[1].totalRuns}/{match.innings[1].totalWickets}
              </p>
            </div>
          )}

          <div className="summary-grid">
            <div className="summary-item">
              <h3>{match.team1Name}</h3>
              <p>
                {match.innings[0].totalRuns}/{match.innings[0].totalWickets}
                <br />
                ({formatOvers(match.innings[0].totalBalls)})
              </p>
            </div>
            {match.innings[1] && (
              <div className="summary-item">
                <h3>{match.team2Name}</h3>
                <p>
                  {match.innings[1].totalRuns}/{match.innings[1].totalWickets}
                  <br />
                  ({formatOvers(match.innings[1].totalBalls)})
                </p>
              </div>
            )}
            <div className="summary-item">
              <h3>Format</h3>
              <p>{match.format}</p>
            </div>
            <div className="summary-item">
              <h3>Total Balls</h3>
              <p>
                1st: {match.innings[0].totalBalls}
                {match.innings[1] && <br />}
                {match.innings[1] && `2nd: ${match.innings[1].totalBalls}`}
              </p>
            </div>
          </div>

          <Scorecards />

          <div style={{ textAlign: 'center', marginTop: '30px' }}>
            <button onClick={onNewMatch} className="btn-success">
              Start New Match
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
