import React from 'react';
import { MatchSetup } from './components/MatchSetup';
import { Scoreboard } from './components/Scoreboard';
import { BallEntry } from './components/BallEntry';
import { MatchSummary } from './components/MatchSummary';
import { useCricketGame } from './hooks/useCricketGame';
import { Player } from './types/cricket';
import './index.css';

function App() {
  const { match, startMatch, addBall, setActiveBatsman, setActiveBowler, endInnings, undo, canUndo } = useCricketGame();

  if (!match) {
    return <MatchSetup onStartMatch={startMatch} />;
  }

  if (match.status === 'completed') {
    return <MatchSummary match={match} onNewMatch={() => window.location.reload()} />;
  }

  return (
    <div className="container">
      <div className="header">
        <h1>🏏 Cricket Score Pro!</h1>
        <p>
          {match.team1Name} vs {match.team2Name}
        </p>
      </div>
      <div className="content">
        <Scoreboard match={match} />
        <BallEntry
          match={match}
          onAddBall={addBall}
          onSetActiveBatsman={setActiveBatsman}
          onSetActiveBowler={setActiveBowler}
          onEndInnings={endInnings}
          onUndo={undo}
          canUndo={canUndo}
        />
      </div>
    </div>
  );
}

export default App;
