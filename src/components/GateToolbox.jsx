import { useDrag } from 'react-dnd';
import './GateToolbox.css';

const gates = [
  { type: 'H', name: 'Hadamard', description: 'Crée une superposition', color: '#3b82f6' },
  { type: 'X', name: 'Pauli-X', description: 'Porte NOT quantique', color: '#ef4444' },
  { type: 'Y', name: 'Pauli-Y', description: 'Rotation autour de Y', color: '#f59e0b' },
  { type: 'Z', name: 'Pauli-Z', description: 'Changement de phase', color: '#8b5cf6' },
  { type: 'CNOT', name: 'CNOT', description: 'Porte contrôlée-NOT', color: '#10b981' }
];

const DraggableGate = ({ gate }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: 'GATE',
    item: { type: gate.type },
    collect: (monitor) => ({
      isDragging: !!monitor.isDragging()
    })
  }), [gate.type]);

  return (
    <div
      ref={drag}
      className={`toolbox-gate ${isDragging ? 'dragging' : ''}`}
      style={{ borderLeftColor: gate.color }}
    >
      <div className="gate-header">
        <span className="gate-type">{gate.type}</span>
        <span className="gate-name">{gate.name}</span>
      </div>
      <p className="gate-description">{gate.description}</p>
    </div>
  );
};

const GateToolbox = () => {
  return (
    <div className="gate-toolbox">
      <h3>🔧 Portes Quantiques</h3>
      <div className="gates-list">
        {gates.map((gate) => (
          <DraggableGate key={gate.type} gate={gate} />
        ))}
      </div>

      <div className="toolbox-info">
        <h4>📚 Guide Rapide</h4>
        <ul>
          <li><strong>H</strong>: Superposition 50/50</li>
          <li><strong>X</strong>: Inverse |0⟩↔|1⟩</li>
          <li><strong>CNOT</strong>: Intrication de qubits</li>
        </ul>
      </div>
    </div>
  );
};

export default GateToolbox;