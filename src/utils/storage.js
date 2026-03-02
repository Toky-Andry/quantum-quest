const STORAGE_KEY = 'quantumquest_circuit';

/**
 * Sauvegarder le circuit dans LocalStorage
 * @param {Object} data - {circuit, numQubits}
 */
export function saveCircuit(data) {
  try {
    const serialized = JSON.stringify(data);
    localStorage.setItem(STORAGE_KEY, serialized);
    return true;
  } catch (error) {
    console.error('Erreur de sauvegarde:', error);
    return false;
  }
}

/**
 * Charger le circuit depuis LocalStorage
 * @returns {Object|null} {circuit, numQubits} ou null
 */
export function loadCircuit() {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return null;
    
    return JSON.parse(serialized);
  } catch (error) {
    console.error('Erreur de chargement:', error);
    return null;
  }
}

/**
 * Supprimer le circuit sauvegardé
 */
export function clearSavedCircuit() {
  localStorage.removeItem(STORAGE_KEY);
}

/**
 * Exporter le circuit en JSON téléchargeable
 * @param {Object} data - {circuit, numQubits, probabilities}
 */
export function exportCircuitJSON(data) {
  const exportData = {
    ...data,
    timestamp: new Date().toISOString(),
    version: '1.0'
  };

  const json = JSON.stringify(exportData, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  
  const link = document.createElement('a');
  link.href = url;
  link.download = `quantum-circuit-${Date.now()}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Importer un circuit depuis un fichier JSON
 * @param {File} file - Fichier JSON
 * @returns {Promise<Object>} Circuit importé
 */
export function importCircuitJSON(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result);
        resolve(data);
      } catch (error) {
        reject(new Error('Fichier JSON invalide'));
      }
    };
    
    reader.onerror = () => reject(new Error('Erreur de lecture du fichier'));
    reader.readAsText(file);
  });
}