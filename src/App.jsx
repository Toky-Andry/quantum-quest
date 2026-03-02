// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App



import { useState, useEffect } from 'react';
import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';
import CircuitBuilder from './components/CircuitBuilder';
import GateToolbox from './components/GateToolbox';
import ProbabilityVisualization from './components/ProbabilityVisualization';
import TutorialPanel from './components/TutorialPanel';
import { simulateCircuit } from './utils/quantumSimulator';
import { saveCircuit, loadCircuit, exportCircuitJSON } from './utils/storage';
import { Play, Save, Download, RotateCcw, BookOpen } from 'lucide-react';
import './App.css';

function App() {
  const [numQubits, setNumQubits] = useState(2);
  const [circuit, setCircuit] = useState([]);
  const [probabilities, setProbabilities] = useState(null);
  const [showTutorial, setShowTutorial] = useState(false);
  const [isSimulating, setIsSimulating] = useState(false);

  // Charger le circuit sauvegardé au démarrage
  useEffect(() => {
    const saved = loadCircuit();
    if (saved) {
      setCircuit(saved.circuit);
      setNumQubits(saved.numQubits);
    }
  }, []);

  // Initialiser le circuit avec des emplacements vides
  useEffect(() => {
    const newCircuit = Array(numQubits).fill(null).map(() => []);
    setCircuit(newCircuit);
    setProbabilities(null);
  }, [numQubits]);

  const handleAddGate = (qubitIndex, gate) => {
    const newCircuit = [...circuit];
    newCircuit[qubitIndex] = [...newCircuit[qubitIndex], gate];
    setCircuit(newCircuit);
  };

  const handleRemoveGate = (qubitIndex, gateIndex) => {
    const newCircuit = [...circuit];
    newCircuit[qubitIndex] = newCircuit[qubitIndex].filter((_, idx) => idx !== gateIndex);
    setCircuit(newCircuit);
  };

  const handleRunSimulation = async () => {
    setIsSimulating(true);
    try {
      const result = await simulateCircuit(circuit, numQubits);
      setProbabilities(result);
    } catch (error) {
      console.error('Simulation error:', error);
      alert('Erreur lors de la simulation: ' + error.message);
    }
    setIsSimulating(false);
  };

  const handleSave = () => {
    saveCircuit({ circuit, numQubits });
    alert('Circuit sauvegardé !');
  };

  const handleExport = () => {
    exportCircuitJSON({ circuit, numQubits, probabilities });
  };

  const handleReset = () => {
    const newCircuit = Array(numQubits).fill(null).map(() => []);
    setCircuit(newCircuit);
    setProbabilities(null);
  };

  const handleLoadTutorial = (tutorialCircuit) => {
    setNumQubits(tutorialCircuit.numQubits);
    setCircuit(tutorialCircuit.circuit);
    setShowTutorial(false);
  };

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="app">
        <header className="header">
          <div className="header-content">
            <h1>⚛️ QuantumQuest</h1>
            <p>Simulateur de Circuits Quantiques Interactif</p>
          </div>
          
          <div className="controls">
            <label className="qubit-selector">
              Qubits:
              <select 
                value={numQubits} 
                onChange={(e) => setNumQubits(Number(e.target.value))}
                disabled={isSimulating}
              >
                <option value={1}>1</option>
                <option value={2}>2</option>
                <option value={3}>3</option>
              </select>
            </label>

            <button 
              className="btn btn-primary" 
              onClick={handleRunSimulation}
              disabled={isSimulating}
            >
              <Play size={18} />
              {isSimulating ? 'Simulation...' : 'Run'}
            </button>

            <button className="btn" onClick={handleSave}>
              <Save size={18} />
              Sauvegarder
            </button>

            <button className="btn" onClick={handleExport}>
              <Download size={18} />
              Exporter JSON
            </button>

            <button className="btn" onClick={handleReset}>
              <RotateCcw size={18} />
              Reset
            </button>

            <button 
              className="btn btn-tutorial" 
              onClick={() => setShowTutorial(!showTutorial)}
            >
              <BookOpen size={18} />
              Tutoriel
            </button>
          </div>
        </header>

        <div className="main-content">
          <aside className="toolbox">
            <GateToolbox />
          </aside>

          <main className="workspace">
            <div className="circuit-section">
              <h2>Circuit Quantique</h2>
              <CircuitBuilder
                circuit={circuit}
                numQubits={numQubits}
                onAddGate={handleAddGate}
                onRemoveGate={handleRemoveGate}
              />
            </div>

            {probabilities && (
              <div className="results-section">
                <h2>Résultats de Mesure</h2>
                <ProbabilityVisualization 
                  probabilities={probabilities}
                  numQubits={numQubits}
                />
              </div>
            )}
          </main>

          {showTutorial && (
            <aside className="tutorial-panel">
              <TutorialPanel onLoadTutorial={handleLoadTutorial} />
            </aside>
          )}
        </div>
      </div>
    </DndProvider>
  );
}

export default App;