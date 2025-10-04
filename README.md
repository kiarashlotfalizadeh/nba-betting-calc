# NBA Betting Calculator

A React-based betting calculator that uses the Kelly Criterion to determine optimal bet sizing for NBA games based on team ratings and odds.

## Features

- Calculate win probability based on team ratings
- Uses NORM.S.DIST for statistical probability calculation
- Implements Kelly Criterion with a 0.5 factor for conservative bet sizing
- Modern, responsive UI

## How It Works

1. **Spread Calculation**: 
   - Calculates rating difference between teams (Team 1 - Team 2)

2. **Win Probability**: 
   - Normalizes the spread by dividing by 12
   - Applies NORM.S.DIST to get win probability

3. **Sportsbook Hold & Team 2 Odds**:
   - Assumes 2.5% hold per side (5% total vig)
   - Calculates Team 2's odds from Team 1's odds using the hold
   - Example: Team 1 at -240 → Team 2 at approximately +200

4. **Kelly Criterion & Edge Detection**:
   - Uses 50% Kelly factor for conservative betting
   - Calculates optimal bet percentage for Team 1 based on provided odds
   - If Team 1 has no edge (Kelly ≤ 0), automatically checks Team 2 using calculated odds
   - Prominently displays which team to bet on with color-coded banner
   - Green banner for Team 1 edge, Red banner for Team 2 edge
   - Multiplies by balance to get recommended bet amount
   - Calculates potential winnings (profit only, excluding the original bet amount)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Inputs

- **Balance**: Your current betting balance
- **Team 1 Rating**: Numerical rating for Team 1
- **Team 2 Rating**: Numerical rating for Team 2
- **Team 1 Odds**: Moneyline odds for Team 1 (e.g., +150 for underdog or -150 for favorite)

## Outputs

- **Bet On**: Which team has the betting edge (Team 1 or Team 2) - prominently displayed
- **Team 1/Team 2 Win Probabilities**: Calculated probabilities for both teams
- **Team 2 Odds**: If Team 2 has the edge, shows the calculated odds (assuming 2.5% hold per side)
- **Kelly Percentage**: Recommended percentage of balance to bet
- **Bet Amount**: Dollar amount to bet based on Kelly Criterion
- **Potential Winnings**: How much you'll win if the bet is successful (profit only, not including original bet)

