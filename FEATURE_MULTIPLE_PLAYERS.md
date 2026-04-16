# Multiple Players Feature - Implementation Guide

## Overview
This feature adds support for managing multiple players per team with detailed batting and bowling statistics tracking during cricket matches.

## What's New

### 1. **Player Management in Match Setup**
- Create teams with multiple named players
- Assign jersey numbers (optional)
- Add/remove players dynamically before match starts
- Minimum 1 player required per team

**How to Use:**
1. Enter team names and match format
2. Select toss winner
3. Click on "Team 1" or "Team 2" tab
4. Enter player name and jersey number (optional)
5. Click "Add Player"
6. Repeat for each player
7. Click "Start Match" when ready (requires ≥1 player per team)

### 2. **Player Selection During Scoring**
- Select active batsman from dropdown
- Select active bowler from dropdown
- Auto-selects first available player at innings start
- Dropdown only shows non-out batsmen for batting team

**How to Use:**
1. During match, use "Batsman" and "Bowler" dropdowns
2. Select from available players
3. Player stats display below selection dropdowns
4. All score entries automatically attributed to selected players

### 3. **Real-Time Player Statistics**
On the scoreboard, view live player stats:

**Batsmen Table:**
- Player name with active indicator (●)
- Current runs scored
- Balls faced
- Strike Rate (runs/balls × 100)
- Status: "In" or "Out"

**Bowlers Table:**
- Player name with active indicator (●)
- Overs bowled
- Runs conceded
- Wickets taken
- Economy Rate (runs/overs)

### 4. **Match Summary with Player Details**
Final scorecard includes:
- Complete batsmen statistics per innings
- Complete bowlers statistics per innings
- Over-by-over breakdown
- Winner and margin calculation

## Data Structure Changes

### Type System
```typescript
interface Player {
  id: string;
  name: string;
  jerseyNumber?: number;
}

interface Batsman extends Player {
  runs: number;
  ballsFaced: number;
  isActive: boolean;
  isOut: boolean;
  dismissalType?: string;
}

interface Bowler extends Player {
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  isActive: boolean;
}

interface Team {
  name: string;
  players: Player[];
}

interface Ball {
  // Now includes specific player IDs and names
  bowlerId: string;
  batsmanId: string;
  bowlerName: string;
  batsmanName: string;
}
```

### Match Initialization
```typescript
createInitialMatch(
  team1Name: string,
  team2Name: string,
  format: CricketFormat,
  tossWinner: string,
  team1Players: Player[] = [],
  team2Players: Player[] = []
)
```

## Component Changes

### MatchSetup.tsx
- **New:** Player management UI with tabs for each team
- **New:** Add/Remove player functionality
- **Updated:** Form submission now requires players

### BallEntry.tsx
- **New:** Player selection dropdowns
- **New:** Real-time batting/bowling stats display
- **Updated:** Ball submission includes player IDs
- **Added:** Auto-selection logic for first available players

### Scoreboard.tsx
- **New:** Batsmen statistics table
- **New:** Bowlers statistics table
- **Added:** Active player indicators
- **Added:** Strike rate and economy rate calculations

### MatchSummary.tsx
- **Enhanced:** Player statistics in final scorecard
- **Added:** Separate batsmen and bowlers tables
- **Added:** Over-by-over breakdown

### useCricketGame.ts
- **New:** `setActiveBatsman()` method
- **New:** `setActiveBowler()` method
- **Updated:** `addBall()` now takes player IDs
- **Updated:** Player stat calculations per ball
- **Added:** Automatic dismissal handling

### cricketUtils.ts
- **Updated:** `createInitialInnings()` now initializes players
- **New:** `createTeam()` helper function
- **Updated:** `createInitialMatch()` accepts player arrays

## Styling Enhancements
- New player management UI styles
- Player selection dropdown styling
- Statistics tables formatting
- Active player indicators (● badge)
- Responsive mobile design
- Status badges for player states

## Usage Examples

### Starting a Match
```
1. Fill in team names and format
2. Select toss winner
3. Switch to Team 1 tab
4. Add 3-11 players (typical squad)
5. Switch to Team 2 tab
6. Add same number of players
7. Click "Start Match"
```

### During Match
```
1. Scoreboard shows:
   - Current batsman/bowler with stats
   - All players table with live stats
2. Select different batsman via dropdown (after dismissal)
3. All runs/wickets tracked per player
4. Stats update in real-time
```

### After Match
```
1. Summary shows final player statistics
2. Highest run scorer visible
3. Most wickets taken visible
4. Economy rates calculated
5. Complete scorecard available
```

## Feature Limitations (In-Memory)
- Data persists only during current session
- Refresh resets everything
- No localStorage/database (future enhancement)
- No player profile history
- No career statistics tracking

## Testing Checklist
- [x] Add multiple players per team
- [x] Remove players before match start
- [x] Start match with minimum players
- [x] Select different batsman
- [x] Select different bowler
- [x] Track batting statistics (runs, balls)
- [x] Track bowling statistics (overs, wickets)
- [x] Calculate strike rate
- [x] Calculate economy rate
- [x] Show active player indicators
- [x] Handle dismissals correctly
- [x] Display final scorecard with stats
- [x] Responsive on mobile

## Future Enhancements
- [x] Player roster management
- [x] Batting statistics tracking
- [x] Bowling statistics tracking
- [ ] Local storage persistence
- [ ] Player career statistics
- [ ] Match history
- [ ] Player export to CSV
- [ ] Photo support
- [ ] Player roles (batsman, bowler, all-rounder)
- [ ] Substitutions mid-match
- [ ] Partnership tracking
- [ ] Fours and sixes counter

## Backward Compatibility
This is a breaking change from the previous version. The app now requires:
- Players to be added before match starts
- Updated Match interface with new fields
- Player IDs tracked throughout the match

To migrate:
1. Start fresh matches with the new player-based setup
2. No data migration needed (in-memory only)

## Support & Troubleshooting

### Players not appearing in dropdown
- Ensure players were added before starting match
- Check that team has at least 1 player

### Stats not updating
- Verify players are selected in dropdowns
- Check that both batsman and bowler are selected

### Dismissal not recorded
- Ensure you select a dismissal type
- Check that wicket count < 10

### Strike rate showing as "-"
- Strike rate displays "-" when balls faced = 0
- Will update after first ball
