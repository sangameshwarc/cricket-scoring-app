# 🏏 Cricket Score Pro - Web-Based Cricket Scoring App

A modern, intuitive web-based cricket scoring application built with React and TypeScript. Perfect for live match scoring with comprehensive support for all cricket events.

## Features

### ✅ Core Functionality
- **Live Score Tracking**: Real-time ball-by-ball scoring
- **Multiple Formats**: Support for T20 (20 overs), ODI (50 overs), and Test Cricket
- **Runs Recording**: 0-6 runs per ball with quick button interface
- **Special Deliveries**: 
  - Wides (automatic +1 run)
  - No-balls (automatic +1 run)
- **Dismissals**: 8 types of dismissals
  - LBW (Leg Before Wicket)
  - Caught
  - Bowled
  - Stumped
  - Run Out
  - Hit Wicket
  - Timed Out
  - Handling the Ball

### 📊 Scoreboard Display
- Real-time score updates for both teams
- Overs and balls tracker
- Wickets counter
- Wide and no-ball counters
- Innings information dashboard

### ⚙️ Game Management
- **Match Setup**: Configure team names, format, and toss winner
- **Undo Functionality**: Revert last ball entry if needed
- **Innings Management**: Automatic transition between 1st and 2nd innings
- **In-Memory Storage**: All data stored in React state (refresh to reset)

### 📈 Match Summary
- Complete match scorecard
- Over-by-over breakdown
- Final winner determination
- Statistics display

### 🎨 User Interface
- **Intuitive Design**: Easy-to-use button interface for scoring
- **Responsive Layout**: Works on desktop and mobile devices
- **Color-Coded Controls**: Different colors for runs, wides, no-balls, and dismissals
- **Status Badges**: Clear visual indicators for match status

## Tech Stack

- **Frontend**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Custom CSS with modern design
- **State Management**: React Hooks (useState, useCallback)
- **Storage**: In-memory (JavaScript objects)

## Project Structure

```
src/
├── components/
│   ├── MatchSetup.tsx        # Initial match configuration
│   ├── Scoreboard.tsx         # Live score display
│   ├── BallEntry.tsx          # Ball-by-ball scoring interface
│   ├── DismissalModal.tsx      # Dismissal type selector
│   └── MatchSummary.tsx        # Final match summary
├── hooks/
│   └── useCricketGame.ts       # Game state management hook
├── types/
│   └── cricket.ts              # TypeScript interfaces
├── utils/
│   └── cricketUtils.ts         # Utility functions
├── App.tsx                     # Main app component
└── index.css                   # Global styles
```

## Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation Steps

1. **Clone or download the project**
   ```bash
   cd gc_cli
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   ```
   http://localhost:5173/
   ```

## Usage

### Starting a Match
1. Enter **Team 1** and **Team 2** names
2. Select cricket **format** (T20, ODI, or Test)
3. Choose **toss winner** (who bats first)
4. Click **Start Match**

### Scoring a Ball
1. Select **runs** (0-6) or special delivery:
   - **Wide**: +1 automatic run, doesn't count as delivery
   - **No Ball**: +1 automatic run, doesn't count as delivery
   - **Wicket**: Dismissal event (+1 wicket)
2. If wicket selected, choose dismissal type from modal
3. Click **Submit Ball**

### Managing the Game
- **Undo**: Revert the last ball entry
- **End Innings**: Manually end innings or start 2nd innings
- **Overs Display**: Track progress (current over/total overs)

### Viewing Summary
- After match completion, view final scorecard
- See over-by-over breakdown
- Start a new match

## Cricket Rules Implemented

### Scoring Rules
- Wides and no-balls: Don't count as deliveries (count as overs = 0.x format)
- Both add automatic +1 run to team score
- Regular deliveries: 0-6 runs (including sixes)

### Dismissals
- Maximum 10 wickets per innings
- Innings ends when all 10 wickets fall or overs completed
- 8 dismissal types supported

### Formats
- **T20**: 20 overs per side (120 deliveries)
- **ODI**: 50 overs per side (300 deliveries)
- **Test**: Unlimited overs (450 as max for interface)

### Match Completion
- First innings ends when: 10 wickets fall OR overs completed
- Second innings ends when: 10 wickets fall OR overs completed OR target exceeded
- Winner: Team with more runs wins (can also be a tie)

## Building for Production

```bash
npm run build
```

Output will be in the `dist/` folder.

## Features Roadmap

### Future Enhancements
- Player management (batting and bowling lineup)
- Detailed player statistics
- Partnership tracking
- Export to CSV/PDF
- Local storage persistence
- Match history
- Multiple match sessions
- Real-time notifications
- Keyboard shortcuts
- Customizable team colors
- Commentary section
- Ball-by-ball video sync

## Keyboard Shortcuts (Future)

- `0-6`: Quick run entry
- `W`: Wide
- `N`: No-ball
- `D`: Dismissal modal
- `U`: Undo
- `Enter`: Submit ball

## Troubleshooting

### Port already in use
```bash
npm run dev -- --port 3000
```

### TypeScript errors
Ensure all TypeScript files are properly saved. The dev server will auto-recompile.

### State not persisting
This app uses in-memory storage. Refresh to start a new match. For persistence, implement localStorage or database integration.

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Contributing

Feel free to fork this project and submit pull requests for improvements!

## License

MIT

## Credits

Built with ❤️ for cricket lovers everywhere! 🏏

---

**Play cricket, track scores, and enjoy the game! 🎉**
