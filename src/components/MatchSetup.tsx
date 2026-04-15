import React, { useState } from 'react';
import { CricketFormat } from '../types/cricket';

interface Props {
  onStartMatch: (team1: string, team2: string, format: CricketFormat, tossWinner: string) => void;
}

export function MatchSetup({ onStartMatch }: Props) {
  const [team1, setTeam1] = useState('');
  const [team2, setTeam2] = useState('');
  const [format, setFormat] = useState<CricketFormat>('T20');
  const [tossWinner, setTossWinner] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (team1.trim() && team2.trim() && tossWinner) {
      onStartMatch(team1.trim(), team2.trim(), format, tossWinner);
    }
  };

  const teams = [team1, team2].filter(t => t.trim());

  return (
    <div className="container">
      <div className="header">
        <h1>🏏 Cricket Score Pro</h1>
        <p>Professional Cricket Scoring App</p>
      </div>
      <div className="content">
        <div className="setup-card">
          <h2>Start New Match</h2>
          <form onSubmit={handleSubmit}>
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="team1">Team 1 Name</label>
                <input
                  id="team1"
                  type="text"
                  placeholder="e.g., India"
                  value={team1}
                  onChange={(e) => setTeam1(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="team2">Team 2 Name</label>
                <input
                  id="team2"
                  type="text"
                  placeholder="e.g., Australia"
                  value={team2}
                  onChange={(e) => setTeam2(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="format">Format</label>
                <select
                  id="format"
                  value={format}
                  onChange={(e) => setFormat(e.target.value as CricketFormat)}
                >
                  <option value="T20">T20 (20 overs)</option>
                  <option value="ODI">ODI (50 overs)</option>
                  <option value="TEST">Test Cricket</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="tossWinner">Toss Winner (Elects to Bat)</label>
                <select
                  id="tossWinner"
                  value={tossWinner}
                  onChange={(e) => setTossWinner(e.target.value)}
                  required
                  disabled={teams.length < 2}
                >
                  <option value="">Select toss winner</option>
                  {teams.map((team) => (
                    <option key={team} value={team}>
                      {team}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <button type="submit" disabled={!team1.trim() || !team2.trim() || !tossWinner}>
              Start Match
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
