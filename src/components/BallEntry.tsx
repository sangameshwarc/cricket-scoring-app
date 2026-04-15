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
    dismissalType?: DismissalType
  ) => void;
  onEndInnings: () => void;
  onUndo: () => void;
  canUndo: boolean;
}

export function BallEntry({
  match,
  onAddBall,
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

  const handleRunClick = (runs: number) => {
    if (!isInningsComplete) {
      onAddBall(runs, false, false, false);
      resetForm();
    }
  };

  const handleWideClick = () => {
    if (!isInningsComplete) {
      onAddBall(0, true, false, false);
      resetForm();
    }
  };

  const handleNoBallClick = () => {
    if (!isInningsComplete) {
      onAddBall(0, false, true, false);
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
    onAddBall(0, false, false, true, dismissalType);
    setShowDismissalModal(false);
    resetForm();
  };

  const resetForm = () => {
    setIsDismissal(false);
  };

  return (
    <>
      <div className="ball-entry">
        <h2>Score Input</h2>

        <div className="current-players">
          <div className="player-info">
            <strong>Batsman</strong>
            <div className="player-name">Batter 1</div>
            <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '5px' }}>
              Next ball ready ⚡
            </div>
          </div>
          <div className="player-info">
            <strong>Bowler</strong>
            <div className="player-name">Bowler 1</div>
            <div style={{ fontSize: '0.85rem', color: '#6b7280', marginTop: '5px' }}>
              {currentInnings.totalBalls % 6}/{Math.floor(currentInnings.totalBalls / 6)} balls
            </div>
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
              disabled={isInningsComplete}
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
            disabled={isInningsComplete}
            title="Record a wide ball"
          >
            📏 Wide
          </button>
          <button
            className="special-button"
            onClick={handleNoBallClick}
            disabled={isInningsComplete}
            title="Record a no-ball"
          >
            ⚠️ No Ball
          </button>
          <button
            className="special-button dismissal"
            onClick={handleWicketClick}
            disabled={currentInnings.totalWickets >= 10 || isInningsComplete}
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
