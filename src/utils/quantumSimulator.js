import QuantumCircuit from 'quantum-circuit';

/**
 * Simule un circuit quantique et retourne les probabilités de mesure
 * @param {Array} circuit - Tableau de portes pour chaque qubit
 * @param {number} numQubits - Nombre de qubits
 * @returns {Object} Probabilités pour chaque état de base
 */
export async function simulateCircuit(circuit, numQubits) {
  // Créer un nouveau circuit quantique
  const qc = new QuantumCircuit(numQubits);

  // Ajouter les portes au circuit
  for (let qubitIndex = 0; qubitIndex < circuit.length; qubitIndex++) {
    const gates = circuit[qubitIndex];
    
    for (let step = 0; step < gates.length; step++) {
      const gate = gates[step];
      
      switch (gate.type) {
        case 'H':
          qc.addGate('h', step, qubitIndex);
          break;
        
        case 'X':
          qc.addGate('x', step, qubitIndex);
          break;
        
        case 'Y':
          qc.addGate('y', step, qubitIndex);
          break;
        
        case 'Z':
          qc.addGate('z', step, qubitIndex);
          break;
        
        case 'CNOT':
          // CNOT nécessite un qubit de contrôle et un qubit cible
          if (gate.control !== undefined && gate.target !== undefined) {
            qc.addGate('cx', step, [gate.control, gate.target]);
          }
          break;
        
        case 'MEASURE':
          qc.addMeasure(step, qubitIndex, qubitIndex);
          break;
        
        default:
          console.warn(`Porte inconnue: ${gate.type}`);
      }
    }
  }

  // Exécuter le circuit
  qc.run();

  // Obtenir les probabilités
  const probs = qc.probabilities();
  
  // Formater les résultats
  const formattedProbs = {};
  
  for (let state in probs) {
    // Convertir l'état en binaire
    const binaryState = parseInt(state).toString(2).padStart(numQubits, '0');
    formattedProbs[binaryState] = probs[state];
  }

  return formattedProbs;
}

/**
 * Exemples de circuits prédéfinis pour les tutoriels
 */
export const tutorialCircuits = {
  superposition: {
    name: 'Superposition avec Hadamard',
    description: 'Un qubit passe dans une porte Hadamard pour créer une superposition égale de |0⟩ et |1⟩',
    numQubits: 1,
    circuit: [
      [{ type: 'H', id: 'h1' }]
    ]
  },
  
  bellState: {
    name: 'État de Bell (Intrication)',
    description: 'Création d\'un état intriqué avec Hadamard + CNOT',
    numQubits: 2,
    circuit: [
      [{ type: 'H', id: 'h1' }],
      [{ type: 'CNOT', control: 0, target: 1, id: 'cnot1' }]
    ]
  },
  
  notGate: {
    name: 'Porte NOT (Pauli-X)',
    description: 'La porte X inverse l\'état du qubit: |0⟩ → |1⟩',
    numQubits: 1,
    circuit: [
      [{ type: 'X', id: 'x1' }]
    ]
  }
};

/**
 * Simule un circuit simple pour tester
 */
export async function testSimulation() {
  // Test 1: Hadamard sur 1 qubit
  console.log('Test 1: Hadamard');
  const result1 = await simulateCircuit([
    [{ type: 'H' }]
  ], 1);
  console.log('Résultat:', result1);
  
  // Test 2: État de Bell
  console.log('Test 2: Bell State');
  const result2 = await simulateCircuit([
    [{ type: 'H' }],
    [{ type: 'CNOT', control: 0, target: 1 }]
  ], 2);
  console.log('Résultat:', result2);
  
  return { result1, result2 };
}