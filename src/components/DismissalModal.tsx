import React, { useState } from 'react';
import { DismissalType } from '../types/cricket';

interface Props {
  isOpen: boolean;
  onConfirm: (dismissalType: DismissalType) => void;
  onCancel: () => void;
}

const DISMISSAL_TYPES: DismissalType[] = [
  'LBW',
  'Caught',
  'Bowled',
  'Stumped',
  'Run Out',
  'Hit Wicket',
  'Timed Out',
  'Handling the Ball',
];

export function DismissalModal({ isOpen, onConfirm, onCancel }: Props) {
  const [selectedDismissal, setSelectedDismissal] = useState<DismissalType | null>(null);

  const handleConfirm = () => {
    if (selectedDismissal) {
      onConfirm(selectedDismissal);
      setSelectedDismissal(null);
    }
  };

  const handleCancel = () => {
    setSelectedDismissal(null);
    onCancel();
  };

  if (!isOpen) return null;

  return (
    <div className="modal">
      <div className="modal-content">
        <h2>Select Dismissal Type</h2>
        <div className="dismissal-types">
          {DISMISSAL_TYPES.map((type) => (
            <div
              key={type}
              className={`dismissal-option ${selectedDismissal === type ? 'selected' : ''}`}
              onClick={() => setSelectedDismissal(type)}
            >
              {type}
            </div>
          ))}
        </div>
        <div className="modal-buttons">
          <button onClick={handleConfirm} disabled={!selectedDismissal} className="btn-success">
            Confirm
          </button>
          <button onClick={handleCancel} className="btn-secondary">
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
}
