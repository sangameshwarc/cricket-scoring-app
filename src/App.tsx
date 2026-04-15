import React from 'react';
import { MatchSetup } from './components/MatchSetup';
import { Scoreboard } from './components/Scoreboard';
import { BallEntry } from './components/BallEntry';
import { MatchSummary } from './components/MatchSummary';
import { useCricketGame } from './hooks/useCricketGame';
import './index.css';

function App() {
  const { match, startMatch, addBall, endInnings, undo, canUndo } = useCricketGame();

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
          {match.innings[0].team} vs {match.team2}
        </p>
      </div>
      <div className="content">
        <Scoreboard match={match} />
        <BallEntry
          match={match}
          onAddBall={addBall}
          onEndInnings={endInnings}
          onUndo={undo}
          canUndo={canUndo}
        />
      </div>
    </div>
  );
}

export default App;
