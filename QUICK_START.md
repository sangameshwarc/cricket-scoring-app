# 🏏 Cricket Score Pro - Quick Start Guide

## App is Running! 🚀

Your cricket scoring app is live at: **http://localhost:5173/**

## How to Use

### 1️⃣ Start a Match
- Enter team names (e.g., "India" vs "Australia")
- Select format: **T20** (20 overs), **ODI** (50 overs), or **Test** (unlimited)
- Choose toss winner (who bats first)
- Click **"Start Match"**

### 2️⃣ Score Each Ball
In the scoring interface, for each delivery:

**For Regular Balls:**
- Click the **runs** button (0-6) to record runs
- Or select **Wide** or **No-ball** for special deliveries
- Or select **Wicket** for dismissals

**For Wickets:**
1. Click the **💀 Wicket** button
2. Select dismissal type from the popup:
   - 🔴 LBW (Leg Before Wicket)
   - 🔴 Caught
   - 🔴 Bowled
   - 🔴 Stumped
   - 🔴 Run Out
   - 🔴 Hit Wicket
   - 🔴 Timed Out
   - 🔴 Handling the Ball

3. Click **"Confirm"**
4. Click **"Submit Ball"**

### 3️⃣ Special Cases
- **Wide**: +1 run, doesn't count as delivery (shows in overs as X.X format)
- **No-ball**: +1 run, doesn't count as delivery
- **Undo**: Click to revert last ball if you made a mistake
- **End Innings**: Click when ready to move to 2nd innings

### 4️⃣ View Match Summary
After both innings complete, view:
- Final scores
- Over-by-over breakdown
- Winner announcement
- Match statistics

## Key Features

✅ **Real-time Scoring** - Live updates as you enter balls
✅ **Multiple Formats** - T20, ODI, and Test cricket
✅ **Smart Tracking** - Automatic wicket counting, overs progress
✅ **Dismissal Types** - All 8 common dismissal modes
✅ **Undo Support** - Fix mistakes easily
✅ **Mobile Friendly** - Works on phones and tablets
✅ **Responsive Design** - Beautiful UI with intuitive controls

## Screen Breakdown

### 📊 Scoreboard (Top)
Shows current score, team names, overs, wickets, wides, no-balls

### 🎮 Scoring Panel (Middle)
- Batsman & Bowler info
- Run selection buttons (0-6)
- Special delivery buttons (Wide, No-ball, Wicket)
- Submit Ball and Undo buttons

### 📈 Progress
- Current overs vs max overs
- Wickets fallen
- Score accumulation

## Cricket Rules Implemented

### Scoring
- **Runs**: 0-6 per regular ball
- **Wides**: Automatic +1, doesn't count toward 6-ball over
- **No-balls**: Automatic +1, doesn't count toward 6-ball over
- **Dismissals**: All wicket types supported

### Innings
- **Ends when**: 10 wickets fall OR overs completed
- **Second innings**: Automatically starts after 1st innings
- **Match ends**: After 2nd innings completes or target exceeded

### Formats
- **T20**: 20 overs (120 balls) per side
- **ODI**: 50 overs (300 balls) per side
- **Test**: Unlimited overs

## Tips & Tricks

💡 **Quick Scoring**: Use the numbered buttons for fastest entry
💡 **Mistakes**: Click Undo immediately to fix
💡 **Overs Format**: X.Y means X overs and Y balls (e.g., 5.3 = 5 overs 3 balls)
💡 **Wickets**: Maximum 10 per innings
💡 **Mobile**: Portrait mode recommended for best experience

## Keyboard Input (if using mouse)
- Click run numbers for quick entry
- Click Special buttons for wides/no-balls/wickets
- Use Undo button if needed
- Submit when ready

## Common Scenarios

**Scenario 1: Regular 4 runs**
1. Click "4"
2. Click "Submit Ball"
3. Score updates automatically

**Scenario 2: Wide ball with 2 runs**
1. Click "📏 Wide" button
2. Scores +1 automatically
3. Click "Submit Ball"
4. Ball doesn't count toward 6-ball over

**Scenario 3: Caught out**
1. Click "💀 Wicket" button
2. Click "Caught" in popup
3. Click "Confirm"
4. Click "Submit Ball"
5. Wickets counter increases

**Scenario 4: Overs Complete (T20)**
- At 20 overs (120 balls), innings auto-ends
- "Start Second Innings" button appears
- 2nd team begins batting

## What's Stored?

✅ **In Memory** - All scores stored in app while running
❌ **NOT Saved** - Refresh page will start new match
💾 **Future**: Could add localStorage or database for persistence

## Support

For any issues:
1. Refresh the page to start fresh
2. Check console for error messages
3. Verify team names and format are selected

## Need Help?

Refer to README_CRICKET.md for detailed documentation!

---

**Enjoy scoring! 🏏 Have a great match!**
