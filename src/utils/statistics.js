export function normSDist(z) {
  const a1 = 0.254829592;
  const a2 = -0.284496736;
  const a3 = 1.421413741;
  const a4 = -1.453152027;
  const a5 = 1.061405429;
  const p = 0.3275911;

  const sign = z < 0 ? -1 : 1;
  const x = Math.abs(z) / Math.sqrt(2.0);

  const t = 1.0 / (1.0 + p * x);
  const erf = 1.0 - (((((a5 * t + a4) * t) + a3) * t + a2) * t + a1) * t * Math.exp(-x * x);

  return 0.5 * (1.0 + sign * erf);
}

export function moneylineToDecimal(moneyline) {
  if (moneyline > 0) {
    return (moneyline / 100) + 1;
  } else {
    return (100 / Math.abs(moneyline)) + 1;
  }
}

export function decimalToMoneyline(decimal) {
  if (decimal >= 2) {
    return Math.round((decimal - 1) * 100);
  } else {
    return Math.round(-100 / (decimal - 1));
  }
}

export function impliedProbabilityFromOdds(decimalOdds) {
  return 1 / decimalOdds;
}

export function calculateTeam2OddsWithHold(team1Moneyline, holdPerSide = 0.025) {
  const team1Decimal = moneylineToDecimal(team1Moneyline);
  const team1ImpliedProb = impliedProbabilityFromOdds(team1Decimal);
  
  const totalHold = holdPerSide * 2;
  const team2ImpliedProb = (1 + totalHold) - team1ImpliedProb;
  
  const team2Decimal = 1 / team2ImpliedProb;
  return team2Decimal;
}

export function calculateWinnings(betAmount, odds) {
  return betAmount * (odds - 1);
}

export function kellyBet(probability, odds, kellyFactor = 0.5) {
  if (odds <= 1) return 0;
  
  const q = 1 - probability;
  const b = odds - 1;
  const kellyFraction = (probability * b - q) / b;
  
  return Math.max(0, kellyFraction * kellyFactor);
}
