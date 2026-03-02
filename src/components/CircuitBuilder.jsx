import { useDrop } from 'react-dnd';
import QubitRow from './QubitRow';
import './CircuitBuilder.css';

const CircuitBuilder = ({ circuit, numQubits, onAddGate, onRemoveGate }) => {
  return (
    <div className="circuit-builder">
      <div className="circuit-grid">
        {/* En-têtes des qubits */}
        <div className="qubit-labels">
          {Array(numQubits).fill(null).map((_, idx) => (
            <div key={idx} className="qubit-label">
              q{idx}: |0⟩
            </div>
          ))}
        </div>

        {/* Lignes de circuit pour chaque qubit */}
        <div className="circuit-rows">
          {circuit.map((gates, qubitIndex) => (
            <QubitRow
              key={qubitIndex}
              qubitIndex={qubitIndex}
              gates={gates}
              onAddGate={onAddGate}
              onRemoveGate={onRemoveGate}
              numQubits={numQubits}
            />
          ))}
        </div>
      </div>

      <div className="circuit-legend">
        <p>💡 <strong>Comment utiliser:</strong></p>
        <ul>
          <li>Glissez-déposez des portes depuis la boîte à outils</li>
          <li>Cliquez sur une porte pour la supprimer</li>
          <li>Utilisez le bouton "Run" pour simuler le circuit</li>
        </ul>
      </div>
    </div>
  );
};

export default CircuitBuilder;