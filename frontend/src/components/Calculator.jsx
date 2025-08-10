import React, { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { mockCalculate } from '../utils/mock';

const Calculator = () => {
  const [display, setDisplay] = useState('0');
  const [previousValue, setPreviousValue] = useState(null);
  const [operation, setOperation] = useState(null);
  const [waitingForOperand, setWaitingForOperand] = useState(false);

  const inputNumber = (num) => {
    if (waitingForOperand) {
      setDisplay(String(num));
      setWaitingForOperand(false);
    } else {
      setDisplay(display === '0' ? String(num) : display + num);
    }
  };

  const inputOperator = (nextOperator) => {
    const inputValue = parseFloat(display);

    if (previousValue === null) {
      setPreviousValue(inputValue);
    } else if (operation) {
      const currentValue = previousValue || 0;
      const newValue = mockCalculate(currentValue, inputValue, operation);

      setDisplay(`${parseFloat(newValue.toFixed(7))}`);
      setPreviousValue(newValue);
    }

    setWaitingForOperand(true);
    setOperation(nextOperator);
  };

  const calculate = () => {
    const inputValue = parseFloat(display);

    if (previousValue !== null && operation) {
      const newValue = mockCalculate(previousValue, inputValue, operation);
      setDisplay(`${parseFloat(newValue.toFixed(7))}`);
      setPreviousValue(null);
      setOperation(null);
      setWaitingForOperand(true);
    }
  };

  const clear = () => {
    setDisplay('0');
    setPreviousValue(null);
    setOperation(null);
    setWaitingForOperand(false);
  };

  const inputDecimal = () => {
    if (waitingForOperand) {
      setDisplay('0.');
      setWaitingForOperand(false);
    } else if (display.indexOf('.') === -1) {
      setDisplay(display + '.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-gray-100 flex items-center justify-center p-4">
      <Card className="w-full max-w-sm mx-auto shadow-2xl bg-white/90 backdrop-blur-sm border-0">
        <CardHeader className="pb-4 text-center">
          <CardTitle className="text-2xl font-bold text-gray-800 tracking-wide">
            حاسبة فهد
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Display */}
          <div className="bg-gray-900 rounded-lg p-4 text-right">
            <div className="text-3xl font-mono text-white overflow-hidden">
              {display}
            </div>
          </div>

          {/* Button Grid */}
          <div className="grid grid-cols-4 gap-3">
            {/* First Row */}
            <Button 
              onClick={clear}
              className="col-span-2 bg-red-500 hover:bg-red-600 text-white font-semibold h-14 text-lg transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              مسح
            </Button>
            <Button 
              onClick={() => inputOperator('÷')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              ÷
            </Button>
            <Button 
              onClick={() => inputOperator('×')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              ×
            </Button>

            {/* Second Row */}
            <Button 
              onClick={() => inputNumber(7)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              7
            </Button>
            <Button 
              onClick={() => inputNumber(8)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              8
            </Button>
            <Button 
              onClick={() => inputNumber(9)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              9
            </Button>
            <Button 
              onClick={() => inputOperator('-')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              -
            </Button>

            {/* Third Row */}
            <Button 
              onClick={() => inputNumber(4)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              4
            </Button>
            <Button 
              onClick={() => inputNumber(5)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              5
            </Button>
            <Button 
              onClick={() => inputNumber(6)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              6
            </Button>
            <Button 
              onClick={() => inputOperator('+')}
              className="bg-orange-500 hover:bg-orange-600 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              +
            </Button>

            {/* Fourth Row */}
            <Button 
              onClick={() => inputNumber(1)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              1
            </Button>
            <Button 
              onClick={() => inputNumber(2)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              2
            </Button>
            <Button 
              onClick={() => inputNumber(3)}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              3
            </Button>
            <Button 
              onClick={calculate}
              className="row-span-2 bg-green-600 hover:bg-green-700 text-white font-bold text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              =
            </Button>

            {/* Fifth Row */}
            <Button 
              onClick={() => inputNumber(0)}
              className="col-span-2 bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              0
            </Button>
            <Button 
              onClick={inputDecimal}
              className="bg-gray-700 hover:bg-gray-800 text-white font-semibold h-14 text-xl transition-all duration-200 transform hover:scale-105 shadow-lg"
            >
              .
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Calculator;