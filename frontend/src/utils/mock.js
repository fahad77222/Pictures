// Mock calculation functions
export const mockCalculate = (firstValue, secondValue, operation) => {
  switch (operation) {
    case '+':
      return firstValue + secondValue;
    case '-':
      return firstValue - secondValue;
    case '×':
      return firstValue * secondValue;
    case '÷':
      return secondValue !== 0 ? firstValue / secondValue : 0;
    default:
      return secondValue;
  }
};

// Mock history storage (for future use)
export const mockHistory = [];

export const addToHistory = (calculation, result) => {
  mockHistory.push({
    id: Date.now(),
    calculation,
    result,
    timestamp: new Date().toLocaleString('ar-SA')
  });
  
  // Keep only last 10 calculations
  if (mockHistory.length > 10) {
    mockHistory.shift();
  }
};

export const getHistory = () => mockHistory;