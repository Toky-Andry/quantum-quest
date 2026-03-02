import { useDrop } from 'react-dnd';
import { X } from 'lucide-react';
import './QubitRow.css';

const QubitRow = ({ qubitIndex, gates, onAddGate, onRemoveGate, numQubits }) => {
  const [{ isOver }, drop] = useDrop(() => ({
    accept: 'GATE',
    drop: (item) => {
      // Gérer les portes à deux qubits (CNOT)
      if (item.type === 'CNOT') {
        // Pour CNOT, demander le qubit cible
        const targetQubit = prompt(
          `Qubit de contrôle: ${qubitIndex}\nEntrez le numéro du qubit cible (0-${numQubits - 1}):`,
          qubitIndex === 0 ? '1' : '0'
        );
        
        if (targetQubit !== null) {
          const target = parseInt(targetQubit);
          if (target >= 0 && target < numQubits && target !== qubitIndex) {
            onAddGate(qubitIndex, {
              type: item.type,
              id: `${item.type}-${Date.now()}`,
              control: qubitIndex,
              target: target
            });
          } else {
            alert('Numéro de qubit cible invalide!');
          }
        }
      } else {
        // Portes à un qubit
        onAddGate(qubitIndex, {
          type: item.type,
          id: `${item.type}-${Date.now()}`
        });
      }
    },
    collect: (monitor) => ({
      isOver: !!monitor.isOver()
    })
  }), [qubitIndex, numQubits, onAddGate]);

  return (
    <div 
      ref={drop}
      className={`qubit-row ${isOver ? 'drop-active' : ''}`}
    >
      <div className="quantum-line"></div>
      
      <div className="gates-container">
        {gates.map((gate, idx) => (
          <div
            key={gate.id}
            className={`gate gate-${gate.type.toLowerCase()}`}
            onClick={() => onRemoveGate(qubitIndex, idx)}
            title={`Cliquez pour supprimer ${gate.type}`}
          >
            <span className="gate-label">{gate.type}</span>
            {gate.type === 'CNOT' && (
              <span className="gate-info">→q{gate.target}</span>
            )}
            <X size={12} className="remove-icon" />
          </div>
        ))}
      </div>
    </div>
  );
};

export default QubitRow;