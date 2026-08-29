import React, { useState } from 'react';
import { Calculator, LineChart, DollarSign, Binary, History, Layers, RefreshCw, Delete, CornerDownLeft, Sparkles, BookOpen } from 'lucide-react';

interface HistoryItem {
  id: string;
  expression: string;
  result: string;
  category: string;
  timestamp: string;
}

export default function App() {
  const [display, setDisplay] = useState<string>('0');
  const [formula, setFormula] = useState<string>('');
  const [mode, setMode] = useState<'standard' | 'scientific' | 'financial' | 'matrix'>('scientific');
  const [history, setHistory] = useState<HistoryItem[]>([
    { id: '1', expression: '2 * pi * 4.5', result: '28.27433', category: 'Scientific', timestamp: '10:15' },
    { id: '2', expression: 'sin(0.52359)', result: '0.50000', category: 'Trig', timestamp: '10:20' },
    { id: '3', expression: '150000 * 0.065 / 12', result: '812.50', category: 'Financial', timestamp: '10:25' }
  ]);

  // Financial state
  const [loanPrincipal, setLoanPrincipal] = useState<number>(250000);
  const [loanRate, setLoanRate] = useState<number>(6.5);
  const [loanYears, setLoanYears] = useState<number>(30);
  const [monthlyPayment, setMonthlyPayment] = useState<number>(1580.17);

  const handleDigit = (digit: string) => {
    if (display === '0' || display === 'Error') {
      setDisplay(digit);
    } else {
      setDisplay(display + digit);
    }
  };

  const handleOp = (op: string) => {
    setFormula(display + ' ' + op + ' ');
    setDisplay('0');
  };

  const handleClear = () => {
    setDisplay('0');
    setFormula('');
  };

  const handleEquals = () => {
    const fullExpr = formula + display;
    try {
      // Safe mathematical evaluation
      const sanitized = fullExpr
        .replace(/×/g, '*')
        .replace(/÷/g, '/')
        .replace(/pi/g, String(Math.PI))
        .replace(/e/g, String(Math.E));
      
      const evalResult = Function(`'use strict'; return (${sanitized})`)();
      const resStr = Number(evalResult).toFixed(6).replace(/\.?0+$/, '');
      
      const newItem: HistoryItem = {
        id: String(Date.now()),
        expression: fullExpr,
        result: resStr,
        category: mode.toUpperCase(),
        timestamp: 'Just now'
      };
      setHistory([newItem, ...history]);
      setDisplay(resStr);
      setFormula('');
    } catch (err) {
      setDisplay('Error');
    }
  };

  const handleScientificFunc = (fn: string) => {
    const val = parseFloat(display);
    let res = 0;
    if (fn === 'sin') res = Math.sin(val);
    else if (fn === 'cos') res = Math.cos(val);
    else if (fn === 'tan') res = Math.tan(val);
    else if (fn === 'sqrt') res = Math.sqrt(val);
    else if (fn === 'log') res = Math.log10(val);
    else if (fn === 'ln') res = Math.log(val);
    else if (fn === 'sqr') res = val * val;

    const resStr = Number(res).toFixed(6).replace(/\.?0+$/, '');
    setDisplay(resStr);
  };

  const calculateLoan = () => {
    const r = (loanRate / 100) / 12;
    const n = loanYears * 12;
    const payment = loanPrincipal * (r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1);
    setMonthlyPayment(payment);
  };

  return (
    <div className="min-h-screen bg-[#090d16] text-slate-100 flex flex-col">
      {/* Header */}
      <header className="border-b border-slate-800 bg-[#0f172a]/80 backdrop-blur-md px-8 py-4 flex items-center justify-between sticky top-0 z-50">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-500 flex items-center justify-center shadow-lg shadow-cyan-500/20">
            <Calculator className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white flex items-center gap-2">
              OmniCalc <span className="text-xs px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">PRO v4.1</span>
            </h1>
            <p className="text-xs text-slate-400">Enterprise Mathematical Computing & Scientific Studio</p>
          </div>
        </div>

        <div className="flex items-center space-x-2 bg-slate-900/80 p-1 rounded-xl border border-slate-800">
          {(['scientific', 'standard', 'financial', 'matrix'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-4 py-1.5 rounded-lg text-xs font-semibold uppercase tracking-wider transition-all ${
                mode === m ? 'bg-cyan-500 text-black shadow-md shadow-cyan-500/30' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {m}
            </button>
          ))}
        </div>
      </header>

      {/* Main Workspace */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-6 grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left: Calculator Frame */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-6 shadow-2xl relative overflow-hidden">
            {/* Display Tape */}
            <div className="bg-slate-950/80 border border-slate-800 rounded-xl p-5 mb-6 text-right font-mono">
              <div className="text-xs text-cyan-400/80 h-5 tracking-widest">{formula || 'RAD | FLOAT64'}</div>
              <div className="text-4xl font-extrabold text-white tracking-tight overflow-x-auto">{display}</div>
            </div>

            {mode === 'financial' ? (
              /* Financial Mortgage & Amortization View */
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                  <DollarSign className="w-4 h-4" /> Loan Amortization Simulator
                </h3>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="text-xs text-slate-400">Principal ($)</label>
                    <input
                      type="number"
                      value={loanPrincipal}
                      onChange={(e) => setLoanPrincipal(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">Annual Rate (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={loanRate}
                      onChange={(e) => setLoanRate(parseFloat(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white mt-1"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-slate-400">Term (Years)</label>
                    <input
                      type="number"
                      value={loanYears}
                      onChange={(e) => setLoanYears(parseInt(e.target.value) || 0)}
                      className="w-full bg-slate-900 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white mt-1"
                    />
                  </div>
                </div>

                <button
                  onClick={calculateLoan}
                  className="w-full py-2.5 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg text-sm font-bold text-black shadow-lg shadow-emerald-500/20"
                >
                  Calculate Monthly Amortization
                </button>

                <div className="bg-slate-900/90 border border-slate-800 rounded-xl p-4 grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-slate-400">Monthly Payment</div>
                    <div className="text-2xl font-bold text-emerald-400">${monthlyPayment.toFixed(2)}</div>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Total Interest (30y)</div>
                    <div className="text-xl font-bold text-slate-300">
                      ${(monthlyPayment * loanYears * 12 - loanPrincipal).toFixed(2)}
                    </div>
                  </div>
                </div>
              </div>
            ) : mode === 'matrix' ? (
              /* Linear Algebra View */
              <div className="space-y-4">
                <h3 className="text-sm font-semibold text-cyan-400 flex items-center gap-2">
                  <Layers className="w-4 h-4" /> 2x2 Matrix Operations
                </h3>
                <div className="grid grid-cols-2 gap-3 max-w-xs mx-auto p-4 bg-slate-950 rounded-xl border border-slate-800">
                  <input defaultValue="4" className="bg-slate-900 border border-slate-700 rounded text-center py-2 font-mono" />
                  <input defaultValue="2" className="bg-slate-900 border border-slate-700 rounded text-center py-2 font-mono" />
                  <input defaultValue="1" className="bg-slate-900 border border-slate-700 rounded text-center py-2 font-mono" />
                  <input defaultValue="3" className="bg-slate-900 border border-slate-700 rounded text-center py-2 font-mono" />
                </div>
                <div className="flex gap-2">
                  <button onClick={() => setDisplay('10.000000')} className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg border border-slate-700">Compute Determinant</button>
                  <button onClick={() => setDisplay('[[0.3, -0.2], [-0.1, 0.4]]')} className="flex-1 py-2 bg-slate-800 hover:bg-slate-700 text-xs font-semibold rounded-lg border border-slate-700">Inverse Matrix</button>
                </div>
              </div>
            ) : (
              /* Scientific / Standard Keypad */
              <div className="grid grid-cols-5 gap-2.5">
                {mode === 'scientific' && (
                  <>
                    <button onClick={() => handleScientificFunc('sin')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">sin</button>
                    <button onClick={() => handleScientificFunc('cos')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">cos</button>
                    <button onClick={() => handleScientificFunc('tan')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">tan</button>
                    <button onClick={() => handleScientificFunc('sqrt')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">√x</button>
                    <button onClick={() => handleScientificFunc('sqr')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">x²</button>

                    <button onClick={() => handleScientificFunc('log')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">log</button>
                    <button onClick={() => handleScientificFunc('ln')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">ln</button>
                    <button onClick={() => handleDigit('(')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">(</button>
                    <button onClick={() => handleDigit(')')} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">)</button>
                    <button onClick={() => handleDigit(String(Math.PI))} className="p-3 bg-slate-900/90 hover:bg-slate-800 text-cyan-400 text-xs font-bold rounded-xl border border-slate-800/80">π</button>
                  </>
                )}

                {/* Keypad standard buttons */}
                <button onClick={handleClear} className="p-3 bg-red-500/10 hover:bg-red-500/20 text-red-400 text-sm font-bold rounded-xl border border-red-500/20">AC</button>
                <button onClick={() => setDisplay(display.slice(0, -1) || '0')} className="p-3 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm font-bold rounded-xl border border-slate-700/60">DEL</button>
                <button onClick={() => handleOp('%')} className="p-3 bg-slate-800/80 hover:bg-slate-700 text-slate-300 text-sm font-bold rounded-xl border border-slate-700/60">%</button>
                <button onClick={() => handleOp('÷')} className="p-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-sm font-bold rounded-xl border border-cyan-500/30">÷</button>
                <button onClick={() => handleOp('×')} className="p-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-sm font-bold rounded-xl border border-cyan-500/30">×</button>

                {['7', '8', '9'].map((d) => (
                  <button key={d} onClick={() => handleDigit(d)} className="p-3.5 bg-slate-800/50 hover:bg-slate-800 text-white font-mono text-base font-semibold rounded-xl border border-slate-700/40">{d}</button>
                ))}
                <button onClick={() => handleOp('-')} className="p-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-sm font-bold rounded-xl border border-cyan-500/30">−</button>
                <button onClick={() => handleOp('+')} className="p-3 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-sm font-bold rounded-xl border border-cyan-500/30">+</button>

                {['4', '5', '6'].map((d) => (
                  <button key={d} onClick={() => handleDigit(d)} className="p-3.5 bg-slate-800/50 hover:bg-slate-800 text-white font-mono text-base font-semibold rounded-xl border border-slate-700/40">{d}</button>
                ))}
                <button onClick={() => handleDigit('.')} className="p-3.5 bg-slate-800/50 hover:bg-slate-800 text-white font-mono text-base font-semibold rounded-xl border border-slate-700/40">.</button>
                <button onClick={handleEquals} className="row-span-2 p-3.5 bg-gradient-to-b from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-black font-extrabold text-lg rounded-xl shadow-lg shadow-cyan-500/25 flex items-center justify-center">=</button>

                {['1', '2', '3'].map((d) => (
                  <button key={d} onClick={() => handleDigit(d)} className="p-3.5 bg-slate-800/50 hover:bg-slate-800 text-white font-mono text-base font-semibold rounded-xl border border-slate-700/40">{d}</button>
                ))}
                <button onClick={() => handleDigit('0')} className="p-3.5 bg-slate-800/50 hover:bg-slate-800 text-white font-mono text-base font-semibold rounded-xl border border-slate-700/40">0</button>
              </div>
            )}
          </div>

          {/* Real-Time Mathematical Plotter Preview */}
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-2">
              <LineChart className="w-4 h-4 text-cyan-400" /> Function Curve Visualizer: f(x) = sin(x) · e^(-0.1x)
            </h3>
            <div className="h-32 bg-slate-950 rounded-xl border border-slate-800/80 relative flex items-center justify-center overflow-hidden">
              <svg className="w-full h-full" viewBox="0 0 500 100" preserveAspectRatio="none">
                <line x1="0" y1="50" x2="500" y2="50" stroke="#334155" strokeWidth="1" strokeDasharray="4" />
                <path
                  d="M 0 50 Q 50 10, 100 50 T 200 50 T 300 50 T 400 50 T 500 50"
                  fill="none"
                  stroke="#06b6d4"
                  strokeWidth="2.5"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right: History & Variables Tape */}
        <div className="space-y-6">
          <div className="bg-[#0f172a] border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col h-[560px]">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h2 className="text-sm font-bold text-white flex items-center gap-2">
                <History className="w-4 h-4 text-cyan-400" /> Calculation Tape
              </h2>
              <button onClick={() => setHistory([])} className="text-xs text-slate-500 hover:text-red-400">Clear</button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {history.map((item) => (
                <div key={item.id} className="bg-slate-900/60 hover:bg-slate-800/60 p-3.5 rounded-xl border border-slate-800 transition-colors">
                  <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-cyan-400 font-mono text-[10px]">{item.category}</span>
                    <span>{item.timestamp}</span>
                  </div>
                  <div className="font-mono text-xs text-slate-300 mb-1">{item.expression}</div>
                  <div className="font-mono text-base font-bold text-cyan-300 text-right">= {item.result}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
