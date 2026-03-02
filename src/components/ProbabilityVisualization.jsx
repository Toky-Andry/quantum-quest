import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, Cell } from 'recharts';
import './ProbabilityVisualization.css';

const ProbabilityVisualization = ({ probabilities, numQubits }) => {
  // Convertir les probabilités en format pour le graphique
  const data = Object.entries(probabilities).map(([state, prob]) => ({
    state: `|${state}⟩`,
    probability: (prob * 100).toFixed(2),
    value: prob
  })).sort((a, b) => b.value - a.value);

  // Couleurs pour les barres
  const COLORS = ['#3b82f6', '#ef4444', '#10b981', '#f59e0b', '#8b5cf6', '#ec4899', '#06b6d4', '#84cc16'];

  return (
    <div className="probability-visualization">
      <div className="stats-summary">
        <h3>Distribution des États</h3>
        <p className="qubit-count">Système à {numQubits} qubit{numQubits > 1 ? 's' : ''}</p>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="state" 
            stroke="#9ca3af"
            style={{ fontSize: '14px' }}
          />
          <YAxis 
            stroke="#9ca3af"
            label={{ value: 'Probabilité (%)', angle: -90, position: 'insideLeft', style: { fill: '#9ca3af' } }}
          />
          <Tooltip 
            contentStyle={{ 
              backgroundColor: '#1f2937', 
              border: '1px solid #374151',
              borderRadius: '8px',
              color: '#f3f4f6'
            }}
            formatter={(value) => `${value}%`}
          />
          <Bar dataKey="probability" radius={[8, 8, 0, 0]}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>

      <div className="probability-table">
        <table>
          <thead>
            <tr>
              <th>État</th>
              <th>Probabilité</th>
              <th>Barre</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item, idx) => (
              <tr key={item.state}>
                <td className="state-label">{item.state}</td>
                <td className="probability-value">{item.probability}%</td>
                <td className="probability-bar-cell">
                  <div className="probability-bar-container">
                    <div 
                      className="probability-bar"
                      style={{ 
                        width: `${item.probability}%`,
                        backgroundColor: COLORS[idx % COLORS.length]
                      }}
                    ></div>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="interpretation">
        <h4>🔍 Interprétation</h4>
        <p>
          {data[0].probability === '100.00' 
            ? `État déterministe: Le système est dans l'état ${data[0].state} avec certitude.`
            : `Superposition quantique: Le système existe simultanément dans plusieurs états.`
          }
        </p>
        {data.length === 2 && parseFloat(data[0].probability) === parseFloat(data[1].probability) && (
          <p className="highlight">⚡ Superposition parfaite détectée!</p>
        )}
      </div>
    </div>
  );
};

export default ProbabilityVisualization;