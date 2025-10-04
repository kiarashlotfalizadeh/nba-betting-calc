import { useState } from 'react';
import { normSDist, kellyBet, moneylineToDecimal, decimalToMoneyline, calculateTeam2OddsWithHold, calculateWinnings } from './utils/statistics';
import './App.css';

function App() {
  const [balance, setBalance] = useState('');
  const [team1Rating, setTeam1Rating] = useState('');
  const [team2Rating, setTeam2Rating] = useState('');
  const [team1Odds, setTeam1Odds] = useState('');
  
  const [results, setResults] = useState(null);

  const calculateBet = () => {
    const balanceNum = parseFloat(balance);
    const rating1 = parseFloat(team1Rating);
    const rating2 = parseFloat(team2Rating);
    const moneyline1 = parseFloat(team1Odds);

    if (isNaN(balanceNum) || isNaN(rating1) || isNaN(rating2) || isNaN(moneyline1)) {
      alert('Please enter valid numbers for all fields');
      return;
    }

    const ratingDiff = rating1 - rating2;
    const normalizedSpread = ratingDiff / 12;
    const team1WinProbability = normSDist(normalizedSpread);
    const team2WinProbability = 1 - team1WinProbability;
    
    const decimalOdds1 = moneylineToDecimal(moneyline1);
    const decimalOdds2 = calculateTeam2OddsWithHold(moneyline1, 0.025);
    const moneyline2 = decimalToMoneyline(decimalOdds2);
    
    const kellyPercentage1 = kellyBet(team1WinProbability, decimalOdds1, 0.5);
    const kellyPercentage2 = kellyBet(team2WinProbability, decimalOdds2, 0.5);
    
    let betTeam, winProbability, kellyPercentage, betAmount, isTeam1Edge, usedOdds, potentialWinnings;
    
    if (kellyPercentage1 >= kellyPercentage2) {
      betTeam = 'Team 1';
      winProbability = team1WinProbability;
      kellyPercentage = kellyPercentage1;
      betAmount = kellyPercentage1 * balanceNum;
      isTeam1Edge = true;
      usedOdds = decimalOdds1;
      potentialWinnings = calculateWinnings(betAmount, decimalOdds1);
    } else {
      betTeam = 'Team 2';
      winProbability = team2WinProbability;
      kellyPercentage = kellyPercentage2;
      betAmount = kellyPercentage2 * balanceNum;
      isTeam1Edge = false;
      usedOdds = decimalOdds2;
      potentialWinnings = calculateWinnings(betAmount, decimalOdds2);
    }

    setResults({
      betTeam,
      winProbability: (winProbability * 100).toFixed(2),
      kellyPercentage: (kellyPercentage * 100).toFixed(2),
      betAmount: betAmount.toFixed(2),
      potentialWinnings: potentialWinnings.toFixed(2),
      isTeam1Edge,
      team2Moneyline: moneyline2 > 0 ? `+${moneyline2}` : moneyline2,
      team1WinProb: (team1WinProbability * 100).toFixed(2),
      team2WinProb: (team2WinProbability * 100).toFixed(2),
      team1Kelly: (kellyPercentage1 * 100).toFixed(2),
      team2Kelly: (kellyPercentage2 * 100).toFixed(2)
    });
  };

  return (
    <div className="app">
      <div className="container">
        <h1>NBA Betting Calculator</h1>
        <p className="subtitle">Kelly Criterion Based Betting Strategy</p>
        
        <div className="calculator">
          <div className="input-section">
            <div className="input-group">
              <label htmlFor="balance">Balance ($)</label>
              <input
                id="balance"
                type="number"
                value={balance}
                onChange={(e) => setBalance(e.target.value)}
                placeholder="Enter your balance"
              />
            </div>

            <div className="input-group">
              <label htmlFor="team1Rating">Team 1 Rating</label>
              <input
                id="team1Rating"
                type="number"
                step="0.1"
                value={team1Rating}
                onChange={(e) => setTeam1Rating(e.target.value)}
                placeholder="Enter Team 1 rating"
              />
            </div>

            <div className="input-group">
              <label htmlFor="team2Rating">Team 2 Rating</label>
              <input
                id="team2Rating"
                type="number"
                step="0.1"
                value={team2Rating}
                onChange={(e) => setTeam2Rating(e.target.value)}
                placeholder="Enter Team 2 rating"
              />
            </div>

            <div className="input-group">
              <label htmlFor="team1Odds">Team 1 Odds (Moneyline)</label>
              <input
                id="team1Odds"
                type="number"
                step="1"
                value={team1Odds}
                onChange={(e) => setTeam1Odds(e.target.value)}
                placeholder="e.g., +150 or -150"
              />
            </div>

            <button onClick={calculateBet} className="calculate-btn">
              Calculate Bet
            </button>
          </div>

          {results && (
            <div className="results-section">
              <div className={`edge-banner ${results.isTeam1Edge ? 'team1' : 'team2'}`}>
                <h2>🎯 BET ON {results.betTeam.toUpperCase()}</h2>
                {!results.isTeam1Edge && (
                  <p className="team2-note">
                    Team 2 Odds (with 2.5% hold): {results.team2Moneyline}
                  </p>
                )}
              </div>
              
              <div className="probabilities-row">
                <div className={`prob-card ${results.isTeam1Edge ? 'winner' : ''}`}>
                  <span className="prob-label">Team 1 Win Probability</span>
                  <span className="prob-value">{results.team1WinProb}%</span>
                  <span className="kelly-debug">Kelly: {results.team1Kelly}%</span>
                </div>
                <div className={`prob-card ${!results.isTeam1Edge ? 'winner' : ''}`}>
                  <span className="prob-label">Team 2 Win Probability</span>
                  <span className="prob-value">{results.team2WinProb}%</span>
                  <span className="kelly-debug">Kelly: {results.team2Kelly}%</span>
                </div>
              </div>

              <div className="result-card">
                <div className="result-item">
                  <span className="result-label">Kelly Percentage</span>
                  <span className="result-value">{results.kellyPercentage}%</span>
                </div>
                <div className="result-item highlight">
                  <span className="result-label">Recommended Bet Amount</span>
                  <span className="result-value">${results.betAmount}</span>
                </div>
                <div className="result-item success">
                  <span className="result-label">Potential Winnings</span>
                  <span className="result-value">${results.potentialWinnings}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;

