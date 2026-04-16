import React, { useState } from 'react';
import { Match, DismissalType } from '../types/cricket';
import { DismissalModal } from './DismissalModal';
import { getMaxOvers, formatOvers } from '../utils/cricketUtils';

interface Props {
  match: Match;
  onAddBall: (
    runs: number,
    isWide: boolean,
    isNoBall: boolean,
    isDismissal: boolean,
    dismissalType?: DismissalType,
    batsmanId?: string,
    bowlerId?: string
  ) => void;
  onSetActiveBatsman: (batsmanId: string) => void;
  onSetActiveBowler: (bowlerId: string) => void;
  onEndInnings: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export function BallEntry({
  match,
  onAddBall,
  onSetActiveBatsman,
  onSetActiveBowler,
  onEndInnings,
  onUndo,
  canUndo,
}: Props) {
  const [isDismissal, setIsDismissal] = useState(false);
  const [showDismissalModal, setShowDismissalModal] = useState(false);

  const currentInnings = match.innings[match.currentInnings];
  const maxOvers = getMaxOvers(match.format);
  const maxBalls = maxOvers * 6;
  const oversCompleted = formatOvers(currentInnings.totalBalls);
  const isInningsComplete =
    currentInnings.totalBalls >= maxBalls || currentInnings.allOut || currentInnings.completed;

  const activeBatsman = currentInnings.batsmen.find(b => b.isActive);
  const activeBowler = currentInnings.bowlers.find(b => b.isActive);
  
  const availableBatsmen = currentInnings.batsmen.filter(b => !b.isOut);
  const availableBowlers = currentInnings.bowlers;

  // Auto-select first available players if none selected
  React.useEffect(() => {
    if (!activeBatsman && availableBatsmen.length > 0) {
      onSetActiveBatsman(availableBatsmen[0].id);
    }
    if (!activeBowler && availableBowlers.length > 0) {
      onSetActiveBowler(availableBowlers[0].id);
    }
  }, [currentInnings.inningsNumber]);

  const handleRunClick = (runs: number) => {
    if (!isInningsComplete && activeBatsman && activeBowler) {
      onAddBall(runs, false, false, false, undefined, activeBatsman.id, activeBowler.id);
      resetForm();
    }
  };

  const handleWideClick = () => {
    if (!isInningsComplete && activeBatsman && activeBowler) {
      onAddBall(0, true, false, false, undefined, activeBatsman.id, activeBowler.id);
      resetForm();
    }
  };

  const handleNoBallClick = () => {
    if (!isInningsComplete && activeBatsman && activeBowler) {
      onAddBall(0, false, true, false, undefined, activeBatsman.id, activeBowler.id);
      resetForm();
    }
  };

  const handleWicketClick = () => {
    if (currentInnings.totalWickets < 10 && !isInningsComplete) {
      setIsDismissal(true);
      setShowDismissalModal(true);
    }
  };

  const handleDismissalSelect = (dismissalType: DismissalType) => {
    if (activeBatsman && activeBowler) {
      onAddBall(0, false, false, true, dismissalType, activeBatsman.id, activeBowler.id);
      setShowDismissalModal(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setIsDismissal(false);
  };

  const strikeRate = activeBatsman && activeBatsman.ballsFaced > 0 
    ? ((activeBatsman.runs / activeBatsman.ballsFaced) * 100).toFixed(2)
    : '-';

  return (
    <>
      <div className="ball-entry">
        <h2>Score Input</h2>

        {/* Player Selection */}
        <div className="player-selection">
          <div className="select-group">
            <label htmlFor="batsman-select">Batsman</label>
            <select
              id="batsman-select"
              value={activeBatsman?.id || ''}
              onChange={(e) => onSetActiveBatsman(e.target.value)}
              disabled={isInningsComplete || availableBatsmen.length === 0}
            >
              <option value="">Select Batsman</option>
              {availableBatsmen.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} (#{b.jerseyNumber || '-'})
                </option>
              ))}
            </select>
          </div>

          <div className="select-group">
            <label htmlFor="bowler-select">Bowler</label>
            <select
              id="bowler-select"
              value={activeBowler?.id || ''}
              onChange={(e) => onSetActiveBowler(e.target.value)}
              disabled={isInningsComplete || availableBowlers.length === 0}
            >
              <option value="">Select Bowler</option>
              {availableBowlers.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.name} (#{b.jerseyNumber || '-'})
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="current-players">
          <div className="player-info">
            <strong>Batsman</strong>
            <div className="player-name">
              {activeBatsman ? activeBatsman.name : 'None Selected'}
            </div>
            {activeBatsman && (
              <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '5px' }}>
                {activeBatsman.runs} runs • {activeBatsman.ballsFaced} balls • SR: {strikeRate}
              </div>
            )}
          </div>
          <div className="player-info">
            <strong>Bowler</strong>
            <div className="player-name">
              {activeBowler ? activeBowler.name : 'None Selected'}
            </div>
            {activeBowler && (
              <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '5px' }}>
                {activeBowler.wickets} wickets • {activeBowler.runs} runs given
              </div>
            )}
          </div>
        </div>

        <h3 style={{ marginBottom: '15px', fontSize: '0.95rem', color: '#6b7280' }}>
          Overs: {oversCompleted} / {maxOvers}
        </h3>

        <div className="run-buttons">
          {[0, 1, 2, 3, 4, 5, 6].map((runs) => (
            <button
              key={runs}
              className="run-button"
              onClick={() => handleRunClick(runs)}
              disabled={isInningsComplete || !activeBatsman || !activeBowler}
              title={`Record ${runs} runs`}
            >
              {runs}
            </button>
          ))}
        </div>

        <div className="special-buttons">
          <button
            className="special-button"
            onClick={handleWideClick}
            disabled={isInningsComplete || !activeBatsman || !activeBowler}
            title="Record a wide ball"
          >
            📏 Wide
          </button>
          <button
            className="special-button"
            onClick={handleNoBallClick}
            disabled={isInningsComplete || !activeBatsman || !activeBowler}
            title="Record a no-ball"
          >
            ⚠️ No Ball
          </button>
          <button
            className="special-button dismissal"
            onClick={handleWicketClick}
            disabled={currentInnings.totalWickets >= 10 || isInningsComplete || !activeBatsman || !activeBowler}
            title="Record a dismissal"
          >
            💀 Wicket
          </button>
        </div>

        <div className="action-buttons">
          <button
            onClick={onUndo}
            disabled={!canUndo}
            className="btn-warning"
            title="Undo last ball"
          >
            ↩️ Undo Last Ball
          </button>
        </div>

        {isInningsComplete && (
          <div style={{ textAlign: 'center', marginTop: '20px' }}>
            <p style={{ marginBottom: '10px', color: '#6b7280', fontWeight: '600' }}>
              {currentInnings.allOut ? 'All Out! ' : 'Innings Complete! '}
              {match.innings.length === 1 ? 'Ready to start Second Innings?' : 'Match Over!'}
            </p>
            <button onClick={onEndInnings} className="btn-success">
              {match.innings.length === 1 ? 'Start Second Innings' : 'View Summary'}
            </button>
          </div>
        )}
      </div>

      <DismissalModal
        isOpen={showDismissalModal}
        onConfirm={handleDismissalSelect}
        onCancel={() => setShowDismissalModal(false)}
      />
    </>
  );
}
