import React, { useState } from 'react';
import { CricketFormat, Player } from '../types/cricket';

interface Props {
  onStartMatch: (
    team1: string,
    team2: string,
    format: CricketFormat,
    tossWinner: string,
    team1Players: Player[],
    team2Players: Player[]
  ) => void;
}

export function MatchSetup({ onStartMatch }: Props) {
  const [team1Name, setTeam1Name] = useState('');
  const [team2Name, setTeam2Name] = useState('');
  const [format, setFormat] = useState<CricketFormat>('T20');
  const [tossWinner, setTossWinner] = useState('');
  
  const [team1Players, setTeam1Players] = useState<Player[]>([]);
  const [team2Players, setTeam2Players] = useState<Player[]>([]);
  
  const [currentTeam, setCurrentTeam] = useState<'team1' | 'team2'>('team1');
  const [playerName, setPlayerName] = useState('');
  const [jerseyNumber, setJerseyNumber] = useState('');

  const teams = [team1Name, team2Name].filter(t => t.trim());
  const currentTeamName = currentTeam === 'team1' ? team1Name : team2Name;
  const currentPlayers = currentTeam === 'team1' ? team1Players : team2Players;

  const handleAddPlayer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!playerName.trim()) return;

    const newPlayer: Player = {
      id: `player_${currentTeam}_${Date.now()}`,
      name: playerName.trim(),
      jerseyNumber: jerseyNumber ? parseInt(jerseyNumber) : undefined,
    };

    if (currentTeam === 'team1') {
      setTeam1Players([...team1Players, newPlayer]);
    } else {
      setTeam2Players([...team2Players, newPlayer]);
    }

    setPlayerName('');
    setJerseyNumber('');
  };

  const handleRemovePlayer = (playerId: string) => {
    if (currentTeam === 'team1') {
      setTeam1Players(team1Players.filter(p => p.id !== playerId));
    } else {
      setTeam2Players(team2Players.filter(p => p.id !== playerId));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (team1Name.trim() && team2Name.trim() && tossWinner && team1Players.length > 0 && team2Players.length > 0) {
      onStartMatch(team1Name.trim(), team2Name.trim(), format, tossWinner, team1Players, team2Players);
    }
  };

  const isReadyToStart =
    team1Name.trim() &&
    team2Name.trim() &&
    tossWinner &&
    team1Players.length > 0 &&
    team2Players.length > 0;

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
            {/* Basic Match Info */}
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="team1">Team 1 Name</label>
                <input
                  id="team1"
                  type="text"
                  placeholder="e.g., India"
                  value={team1Name}
                  onChange={(e) => setTeam1Name(e.target.value)}
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="team2">Team 2 Name</label>
                <input
                  id="team2"
                  type="text"
                  placeholder="e.g., Australia"
                  value={team2Name}
                  onChange={(e) => setTeam2Name(e.target.value)}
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

            {/* Player Management */}
            <div className="player-management">
              <h3>Add Players</h3>
              <div className="team-tabs">
                <button
                  type="button"
                  className={`tab ${currentTeam === 'team1' ? 'active' : ''}`}
                  onClick={() => setCurrentTeam('team1')}
                  disabled={!team1Name.trim()}
                >
                  {team1Name.trim() || 'Team 1'} ({team1Players.length})
                </button>
                <button
                  type="button"
                  className={`tab ${currentTeam === 'team2' ? 'active' : ''}`}
                  onClick={() => setCurrentTeam('team2')}
                  disabled={!team2Name.trim()}
                >
                  {team2Name.trim() || 'Team 2'} ({team2Players.length})
                </button>
              </div>

              <div className="add-player-form">
                <h4>{currentTeamName}</h4>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="playerName">Player Name</label>
                    <input
                      id="playerName"
                      type="text"
                      placeholder="Enter player name"
                      value={playerName}
                      onChange={(e) => setPlayerName(e.target.value)}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="jerseyNumber">Jersey Number</label>
                    <input
                      id="jerseyNumber"
                      type="number"
                      placeholder="e.g., 7"
                      value={jerseyNumber}
                      onChange={(e) => setJerseyNumber(e.target.value)}
                      min="1"
                      max="99"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={handleAddPlayer}
                    className="btn-add-player"
                    disabled={!playerName.trim()}
                  >
                    Add Player
                  </button>
                </div>
              </div>

              <div className="players-list">
                {currentPlayers.length === 0 ? (
                  <p className="empty-message">No players added yet</p>
                ) : (
                  <ul>
                    {currentPlayers.map((player) => (
                      <li key={player.id} className="player-item">
                        <span>
                          #{player.jerseyNumber || '-'} {player.name}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemovePlayer(player.id)}
                          className="btn-remove"
                        >
                          ✕
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <button type="submit" disabled={!isReadyToStart} className="btn-start-match">
              Start Match
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
