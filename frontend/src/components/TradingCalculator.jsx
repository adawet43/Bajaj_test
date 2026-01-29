import React, { useState } from 'react';
import { stocksList } from '../mock';
import { Button } from './ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Slider } from './ui/slider';
import { Card } from './ui/card';
import { TrendingUp, DollarSign, Percent, BarChart3 } from 'lucide-react';
import { toast } from 'sonner';

const TradingCalculator = () => {
  const [selectedStock, setSelectedStock] = useState(null);
  const [investment, setInvestment] = useState([50000]);
  const [calculationResult, setCalculationResult] = useState(null);

  const handleCalculate = () => {
    if (!selectedStock) {
      toast.error('Please select a stock first!');
      return;
    }

    const investmentAmount = investment[0];
    const shares = Math.floor(investmentAmount / selectedStock.price);
    const actualInvestment = shares * selectedStock.price;
    const remainingCash = investmentAmount - actualInvestment;
    
    // Mock calculation - simulating potential returns
    const estimatedReturn = (Math.random() * 0.3 - 0.1) * 100; // -10% to +20%
    const estimatedValue = actualInvestment * (1 + estimatedReturn / 100);
    const profit = estimatedValue - actualInvestment;

    setCalculationResult({
      stock: selectedStock,
      investmentAmount,
      shares,
      actualInvestment,
      remainingCash,
      estimatedReturn,
      estimatedValue,
      profit
    });

    toast.success('Investment calculated successfully!');
  };

  const handleStockSelect = (value) => {
    const stock = stocksList.find(s => s.symbol === value);
    setSelectedStock(stock);
    setCalculationResult(null);
  };

  return (
    <div className="bg-slate-800/50 backdrop-blur-sm rounded-2xl p-6 border border-slate-700">
      <h3 className="text-2xl font-bold text-white mb-6">Trading Calculator</h3>
      
      {/* Stock Selection */}
      <div className="mb-6">
        <label className="block text-slate-300 font-medium mb-3">
          Choose Company Stocks
          <span className="text-slate-500 text-sm ml-2">(Select one stock only)</span>
        </label>
        <Select onValueChange={handleStockSelect}>
          <SelectTrigger className="w-full bg-slate-900 border-slate-700 text-white">
            <SelectValue placeholder="<Select Names>" />
          </SelectTrigger>
          <SelectContent className="bg-slate-900 border-slate-700">
            {stocksList.map((stock) => (
              <SelectItem key={stock.id} value={stock.symbol} className="text-white hover:bg-slate-800">
                {stock.name} - ₹{stock.price}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Investment Slider */}
      <div className="mb-6">
        <label className="block text-white font-semibold text-lg mb-3">
          Enter Your Available Initial Investment Fund
        </label>
        <p className="text-slate-400 text-sm mb-4">Select a range of values</p>
        <div className="mb-4">
          <p className="text-cyan-400 text-xl font-bold mb-4">₹{investment[0].toLocaleString('en-IN')}</p>
          <Slider
            value={investment}
            onValueChange={setInvestment}
            min={1000}
            max={1000000}
            step={1000}
            className="mb-2"
          />
          <div className="flex justify-between text-slate-400 text-sm mt-2">
            <span>₹1,000</span>
            <span>₹10,00,000</span>
          </div>
        </div>
      </div>

      {/* Calculate Button */}
      <Button
        onClick={handleCalculate}
        className="w-full bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white font-semibold py-6 text-lg shadow-lg shadow-orange-500/30 transition-all duration-300 hover:shadow-xl hover:shadow-orange-500/40"
      >
        Calculate
      </Button>

      {/* Results Display */}
      {calculationResult && (
        <Card className="mt-6 bg-slate-900 border-slate-700 p-6">
          <h4 className="text-xl font-bold text-white mb-4 flex items-center">
            <BarChart3 className="w-5 h-5 mr-2 text-orange-500" />
            Investment Analysis
          </h4>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Shares Purchased</p>
              <p className="text-white text-2xl font-bold">{calculationResult.shares}</p>
            </div>
            
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Stock Price</p>
              <p className="text-white text-2xl font-bold">₹{calculationResult.stock.price}</p>
            </div>
            
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1 flex items-center">
                <DollarSign className="w-4 h-4 mr-1" />
                Actual Investment
              </p>
              <p className="text-white text-2xl font-bold">₹{calculationResult.actualInvestment.toLocaleString('en-IN')}</p>
            </div>
            
            <div className="bg-slate-800 rounded-lg p-4">
              <p className="text-slate-400 text-sm mb-1">Remaining Cash</p>
              <p className="text-white text-2xl font-bold">₹{calculationResult.remainingCash.toFixed(2)}</p>
            </div>
            
            <div className={`rounded-lg p-4 col-span-2 ${calculationResult.profit >= 0 ? 'bg-green-900/30 border border-green-500/30' : 'bg-red-900/30 border border-red-500/30'}`}>
              <p className="text-slate-300 text-sm mb-1 flex items-center">
                <Percent className="w-4 h-4 mr-1" />
                Estimated Return (Simulated)
              </p>
              <p className={`text-3xl font-bold ${calculationResult.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {calculationResult.estimatedReturn > 0 ? '+' : ''}{calculationResult.estimatedReturn.toFixed(2)}%
              </p>
              <p className="text-slate-300 mt-2">
                Estimated Value: <span className="font-bold text-white">₹{calculationResult.estimatedValue.toFixed(2)}</span>
              </p>
              <p className="text-slate-300">
                Profit/Loss: <span className={`font-bold ${calculationResult.profit >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                  {calculationResult.profit >= 0 ? '+' : ''}₹{calculationResult.profit.toFixed(2)}
                </span>
              </p>
            </div>
          </div>
          
          <p className="text-slate-400 text-xs mt-4 italic">
            * This is a simulated calculation for educational purposes only. Actual returns may vary.
          </p>
        </Card>
      )}
    </div>
  );
};

export default TradingCalculator;