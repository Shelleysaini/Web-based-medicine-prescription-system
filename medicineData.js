// NOTE: For simplicity and to avoid circular dependencies, the main script.js
// will use the combined data structures below. Keep this file updated if you
// prefer to load data separately, but for the current setup, the logic needs
// these mappings.

// Map disease to medicine names
const diseaseMedicineNames = {
    Flu: ['Paracetamol', 'Oseltamivir'],
    'Common Cold': ['Cetirizine', 'Paracetamol'],
    Malaria: ['Chloroquine'],
    Bronchitis: ['Amoxicillin'],
    Migraine: ['Ibuprofen'],
    Anemia: ['Iron Tablets']
    // NOTE: EXPAND THIS OBJECT TO MAP ALL 100+ DISEASES
};

// --- Medicine Data and Warnings (Detailed) ---
const medicineMap = {
  'Paracetamol': { 
    dosage: '500mg twice a day', 
    desc: 'Relieves fever and pain.',
    warnings: [
      { type: 'Contraindication', message: 'Avoid if you have severe liver disease.' }
    ]
  },
  'Oseltamivir': { 
    dosage: '75mg twice a day', 
    desc: 'Antiviral for flu.',
    warnings: [] 
  },
  'Cetirizine': { 
    dosage: '10mg once a day', 
    desc: 'Relieves allergy and congestion.',
    warnings: [
      { type: 'Interaction', message: 'Do not take with alcohol due to increased drowsiness.' }
    ]
  },
  'Chloroquine': { 
    dosage: '500mg daily', 
    desc: 'Antimalarial drug.',
    warnings: [
      { type: 'Interaction', message: 'Consult a doctor if taking cardiac medication.' }
    ] 
  },
  'Amoxicillin': { 
    dosage: '500mg thrice a day', 
    desc: 'Antibiotic for bacterial infection.',
    warnings: [
      { type: 'Contraindication', message: 'Do not take if allergic to penicillin.' }
    ]
  },
  'Ibuprofen': { 
    dosage: '400mg as needed', 
    desc: 'Pain reliever for headache.',
    warnings: [
      { type: 'Contraindication', message: 'Avoid if you have stomach ulcers or severe kidney issues.' }
    ]
  },
  'Iron Tablets': { 
    dosage: '1 tablet daily', 
    desc: 'Replenishes iron levels.',
    warnings: [
      { type: 'Interaction', message: 'Do not take with milk or antacids as absorption is reduced.' }
    ]
  }
  // NOTE: EXPAND THIS OBJECT TO INCLUDE 100+ UNIQUE MEDICINES
};