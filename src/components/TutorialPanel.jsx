import { BookOpen, Zap, Link2 } from 'lucide-react';
import './TutorialPanel.css';

const tutorials = [
  {
    id: 'superposition',
    title: '1. Superposition Simple',
    icon: <Zap size={24} />,
    description: 'Découvrez comment créer une superposition avec la porte Hadamard',
    steps: [
      'Hadamard crée une superposition égale de |0⟩ et |1⟩',
      'Résultat attendu: 50% |0⟩ et 50% |1⟩',
      'Concept clé: État quantique indéterminé'
    ],
    circuit: {
      numQubits: 1,
      circuit: [
        [{ type: 'H', id: 'h1' }]
      ]
    }
  },
  {
    id: 'bell',
    title: '2. État de Bell (Intrication)',
    icon: <Link2 size={24} />,
    description: 'Créez un état intriqué entre deux qubits',
    steps: [
      'H sur q0 crée la superposition initiale',
      'CNOT intrigue q0 et q1',
      'Résultat: 50% |00⟩ et 50% |11⟩',
      'Les qubits sont maintenant corrélés!'
    ],
    circuit: {
      numQubits: 2,
      circuit: [
        [{ type: 'H', id: 'h1' }],
        [{ type: 'CNOT', control: 0, target: 1, id: 'cnot1' }]
      ]
    }
  },
  {
    id: 'not',
    title: '3. Porte NOT Quantique',
    icon: <BookOpen size={24} />,
    description: 'Inversez l\'état d\'un qubit avec Pauli-X',
    steps: [
      'Le qubit commence à |0⟩',
      'La porte X (NOT) l\'inverse à |1⟩',
      'Résultat: 100% |1⟩',
      'Équivalent quantique du NOT classique'
    ],
    circuit: {
      numQubits: 1,
      circuit: [
        [{ type: 'X', id: 'x1' }]
      ]
    }
  }
];

const TutorialPanel = ({ onLoadTutorial }) => {
  return (
    <div className="tutorial-panel">
      <div className="tutorial-header">
        <h2>📖 Tutoriels Interactifs</h2>
        <p>Cliquez sur un tutoriel pour charger le circuit</p>
      </div>

      <div className="tutorials-list">
        {tutorials.map((tutorial) => (
          <div key={tutorial.id} className="tutorial-card">
            <div className="tutorial-icon">{tutorial.icon}</div>
            
            <div className="tutorial-content">
              <h3>{tutorial.title}</h3>
              <p className="tutorial-description">{tutorial.description}</p>
              
              <div className="tutorial-steps">
                <strong>Étapes:</strong>
                <ol>
                  {tutorial.steps.map((step, idx) => (
                    <li key={idx}>{step}</li>
                  ))}
                </ol>
              </div>

              <button 
                className="load-tutorial-btn"
                onClick={() => onLoadTutorial(tutorial.circuit)}
              >
                Charger ce circuit
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="tutorial-footer">
        <h3>🎓 Ressources Supplémentaires</h3>
        <ul>
          <li>
            <a href="https://quantum-computing.ibm.com/" target="_blank" rel="noopener noreferrer">
              IBM Quantum Learning
            </a>
          </li>
          <li>
            <a href="https://qiskit.org/textbook/" target="_blank" rel="noopener noreferrer">
              Qiskit Textbook
            </a>
          </li>
          <li>
            <a href="https://www.quantum-inspire.com/" target="_blank" rel="noopener noreferrer">
              Quantum Inspire
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default TutorialPanel;