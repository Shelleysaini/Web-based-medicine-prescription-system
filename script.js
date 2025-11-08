// --- DATA: Symptom to Disease Mappings (No Change) ---
const symptomsData = {
  // GENERAL / CONSTITUTIONAL (Category: general)
  fever: ['Flu', 'Common Cold', 'Malaria', 'Strep Throat', 'Pneumonia'],
  fatigue: ['Anemia', 'Hypothyroidism', 'Flu', 'Chronic Fatigue Syndrome', 'Depression'],
  weakness: ['Anemia', 'Hypothyroidism', 'Dehydration'],
  'weight loss': ['Hyperthyroidism', 'Diabetes Type 1', 'Cancer'],
  chills: ['Flu', 'Malaria', 'Pyelonephritis'],
  'night sweats': ['Tuberculosis', 'Menopause', 'Anxiety'],

  // NEUROLOGICAL (Category: neurological)
  headache: ['Migraine', 'Tension Headache', 'Sinusitis', 'Meningitis'],
  dizziness: ['Vertigo', 'Anemia', 'Dehydration'],
  numbness: ['Diabetes', 'B12 Deficiency', 'Stroke'],
  tingling: ['Diabetes', 'B12 Deficiency', 'Carpal Tunnel Syndrome'],
  tremors: ['Parkinson\'s Disease', 'Hyperthyroidism', 'Anxiety'],
  seizures: ['Epilepsy', 'Meningitis', 'Stroke'],
  'memory loss': ['Alzheimer\'s Disease', 'Vitamin B12 Deficiency', 'Hypothyroidism'],

  // RESPIRATORY (Category: respiratory)
  cough: ['Bronchitis', 'Common Cold', 'Asthma', 'Pneumonia'],
  'shortness of breath': ['Asthma', 'Pneumonia', 'Heart Failure', 'Anxiety'],
  wheezing: ['Asthma', 'Allergies', 'COPD'],
  'chest tightness': ['Angina', 'Asthma', 'Panic Attack'],
  sneezing: ['Common Cold', 'Allergies'],

  // CARDIOVASCULAR (Category: cardiovascular)
  'chest pain': ['Angina', 'Heart Attack', 'Acid Reflux'],
  palpitations: ['Anxiety', 'Hyperthyroidism', 'Arrhythmia'],
  'high blood pressure': ['Hypertension'],
  'low blood pressure': ['Dehydration', 'Anemia'],
  'swelling in legs': ['Heart Failure', 'Kidney Disease', 'Deep Vein Thrombosis'],

  // GASTROINTESTINAL (DIGESTIVE) (Category: gastrointestinal)
  nausea: ['Food Poisoning', 'Gastritis', 'Migraine'],
  vomiting: ['Food Poisoning', 'Gastritis', 'Gastroenteritis'],
  diarrhea: ['Gastroenteritis', 'IBS', 'Food Poisoning'],
  constipation: ['IBS', 'Hypothyroidism', 'Dehydration'],
  'stomach pain': ['Gastritis', 'Appendicitis', 'Irritable Bowel Syndrome', 'Ulcer'],
  bloating: ['IBS', 'Food Intolerance', 'Gastritis'],
  heartburn: ['Acid Reflux', 'GERD'],

  // MUSCULOSKELETAL (Category: musculoskeletal)
  'joint pain': ['Rheumatoid Arthritis', 'Lyme Disease', 'Flu', 'Osteoarthritis'],
  'muscle ache': ['Flu', 'Fibromyalgia', 'Strep Throat'],
  stiffness: ['Osteoarthritis', 'Rheumatoid Arthritis'],
  'swelling (joint)': ['Gout', 'Rheumatoid Arthritis'],
  cramps: ['Dehydration', 'Electrolyte Imbalance'],

  // DERMATOLOGICAL (SKIN & HAIR) (Category: dermatological)
  rash: ['Lyme Disease', 'Allergies', 'Measles', 'Eczema'],
  itching: ['Allergies', 'Eczema', 'Hives'],
  redness: ['Infection', 'Acne', 'Rosacea'],
  dryness: ['Eczema', 'Dehydration', 'Hypothyroidism'],
  'hair loss': ['Hypothyroidism', 'Iron Deficiency', 'Alopecia'],
  acne: ['Hormonal Imbalance'],
  lesions: ['Infection', 'Skin Cancer'],

  // PSYCHOLOGICAL / BEHAVIORAL (Category: neurological)
  anxiety: ['Generalized Anxiety Disorder', 'Hyperthyroidism', 'Panic Attack'],
  depression: ['Major Depressive Disorder', 'Hypothyroidism', 'Anemia'],
  'mood swings': ['Bipolar Disorder', 'Hormonal Imbalance'],
  insomnia: ['Anxiety', 'Sleep Apnea'],
  irritability: ['Anxiety', 'Hyperthyroidism'],

  // ENDOCRINE / HORMONAL (Category: other)
  'excessive thirst/hunger': ['Diabetes'],
  'heat intolerance': ['Hyperthyroidism'],
  'cold intolerance': ['Hypothyroidism', 'Anemia'],
  'weight fluctuation': ['Hypothyroidism', 'Hyperthyroidism', 'Hormonal Imbalance'],

  // URINARY / RENAL (Category: other)
  'frequent urination': ['Diabetes', 'Urinary Tract Infection'],
  'painful urination': ['Urinary Tract Infection', 'Kidney Stones'],
  'blood in urine': ['Kidney Stones', 'Bladder Cancer', 'Urinary Tract Infection'],
  'urine retention': ['Prostate Enlargement'],

  // REPRODUCTIVE (MALE/FEMALE) (Category: other)
  'irregular periods': ['Polycystic Ovary Syndrome', 'Menopause'],
  'erectile dysfunction': ['Diabetes', 'Hypertension', 'Depression'],
  'vaginal discharge': ['Yeast Infection', 'Bacterial Vaginosis'],
  'pelvic pain': ['Endometriosis', 'Appendicitis', 'UTI'],

  // SENSORY (EYES, EARS, NOSE, MOUTH, THROAT) (Category: other)
  'blurred vision': ['Diabetes', 'Migraine', 'Cataracts'],
  'eye redness': ['Allergies', 'Conjunctivitis'],
  'ear pain': ['Otitis Media', 'Sinusitis'],
  'hearing loss': ['Presbycusis', 'Otitis Media'],
  'sore throat': ['Strep Throat', 'Tonsillitis', 'Common Cold'],
  'loss of taste/smell': ['Common Cold', 'COVID-19'],

  // IMMUNE / ALLERGIC (Category: general)
  hives: ['Allergies', 'Food Poisoning'],
  anaphylaxis: ['Severe Allergic Reaction'],

  // METABOLIC / NUTRITIONAL (Category: general)
  'weakness due to anemia': ['Iron Deficiency'],
  'vitamin deficiency symptoms': ['Vitamin D Deficiency', 'B12 Deficiency'],
  dehydration: ['Gastroenteritis', 'Heat Exhaustion']
};

// --- DATA: Symptom to Category Mapping for Filtering (No Change) ---
const symptomCategoryMap = {
    // General
    fever: 'general', fatigue: 'general', weakness: 'general', 'weight loss': 'general', chills: 'general', 'night sweats': 'general',
    hives: 'general', anaphylaxis: 'general', 'weakness due to anemia': 'general', 'vitamin deficiency symptoms': 'general', dehydration: 'general',

    // Neurological (includes psychological for filter simplicity)
    headache: 'neurological', dizziness: 'neurological', numbness: 'neurological', tingling: 'neurological', tremors: 'neurological', seizures: 'neurological', 'memory loss': 'neurological',
    anxiety: 'neurological', depression: 'neurological', 'mood swings': 'neurological', insomnia: 'neurological', irritability: 'neurological',

    // Respiratory
    cough: 'respiratory', 'shortness of breath': 'respiratory', wheezing: 'respiratory', 'chest tightness': 'respiratory', sneezing: 'respiratory',

    // Cardiovascular
    'chest pain': 'cardiovascular', palpitations: 'cardiovascular', 'high blood pressure': 'cardiovascular', 'low blood pressure': 'cardiovascular', 'swelling in legs': 'cardiovascular',

    // Gastrointestinal
    nausea: 'gastrointestinal', vomiting: 'gastrointestinal', diarrhea: 'gastrointestinal', constipation: 'gastrointestinal', 'stomach pain': 'gastrointestinal', bloating: 'gastrointestinal', heartburn: 'gastrointestinal',

    // Musculoskeletal
    'joint pain': 'musculoskeletal', 'muscle ache': 'musculoskeletal', stiffness: 'musculoskeletal', 'swelling (joint)': 'musculoskeletal', cramps: 'musculoskeletal',

    // Dermatological
    rash: 'dermatological', itching: 'dermatological', redness: 'dermatological', dryness: 'dermatological', 'hair loss': 'dermatological', acne: 'dermatological', lesions: 'dermatological',

    // Other (Endocrine, Urinary, Reproductive, Sensory)
    'excessive thirst/hunger': 'other', 'heat intolerance': 'other', 'cold intolerance': 'other', 'weight fluctuation': 'other',
    'frequent urination': 'other', 'painful urination': 'other', 'blood in urine': 'other', 'urine retention': 'other',
    'irregular periods': 'other', 'erectile dysfunction': 'other', 'vaginal discharge': 'other', 'pelvic pain': 'other',
    'blurred vision': 'other', 'eye redness': 'other', 'ear pain': 'other', 'hearing loss': 'other', 'sore throat': 'other', 'loss of taste/smell': 'other',
};

// --- DATA: Disease to Medicine Name Mappings (No Change) ---
const diseaseMedicineNames = {
    // Existing/Updated Core
    Flu: ['Paracetamol', 'Oseltamivir'],
    'Common Cold': ['Cetirizine', 'Paracetamol'],
    Malaria: ['Chloroquine'],
    Migraine: ['Ibuprofen', 'Sumatriptan'], 
    Anemia: ['Iron Tablets', 'B12 Supplement'],
    
    // NEW DISEASES MAPPING
    'Strep Throat': ['Amoxicillin'],
    'Pneumonia': ['Azithromycin', 'Amoxicillin'],
    'Meningitis': ['Ceftriaxone'],
    'Chronic Fatigue Syndrome': ['B12 Supplement'],
    'Rheumatoid Arthritis': ['Methotrexate'],
    'Lyme Disease': ['Doxycycline'],
    Allergies: ['Cetirizine'],
    'Appendicitis': ['Surgical Referral'], 
    'Irritable Bowel Syndrome': ['Mebeverine'],
    'Heart Failure': ['Furosemide', 'Lisinopril'], 
    'Measles': ['Vitamin A Supplement'],
    'Tonsillitis': ['Amoxicillin'],
    'Hypothyroidism': ['Levothyroxine'],
    'Hyperthyroidism': ['Methimazole'],
    'Diabetes': ['Metformin'],
    'Hypertension': ['Lisinopril'],
    'Vertigo': ['Meclizine'],
    'Epilepsy': ['Levetiracetam'],
    'Alzheimer\'s Disease': ['Donepezil'],
    'Urinary Tract Infection': ['Trimethoprim'],
    'Yeast Infection': ['Fluconazole'],
    'Gastroenteritis': ['Loperamide', 'Oral Rehydration Solution'],
    'Acid Reflux': ['Omeprazole'],
    'Gout': ['Colchicine'],
    'Polycystic Ovary Syndrome': ['Metformin'], 
    'Endometriosis': ['Ibuprofen'], 
    'Prostate Enlargement': ['Tamsulosin'], 
};

// --- DATA: Home Care Advice Mappings (No Change) ---
const homeCareAdvice = {
    'Common Cold': [
        "Ensure plenty of rest to help your body recover.",
        "Drink warm fluids (tea, broth) to soothe your throat and prevent dehydration.",
        "Use saline nasal sprays or a humidifier to relieve congestion.",
        "Avoid close contact with others to prevent spreading the virus."
    ],
    'Flu': [
        "Stay home and rest completely. Limit physical activity.",
        "Maintain high fluid intake (water, electrolyte drinks) to prevent dehydration due to fever and sweating.",
        "Symptomatic relief using over-the-counter pain relievers (Paracetamol).",
        "Monitor for severe symptoms like shortness of breath or persistent chest pain, which require immediate medical attention."
    ],
    'Gastroenteritis': [
        "Focus on rehydration with Oral Rehydration Solution (ORS) or electrolyte drinks.",
        "Eat bland foods (BRAT diet: bananas, rice, applesauce, toast) and avoid dairy or fatty/spicy foods.",
        "Avoid caffeine and alcohol, which can worsen dehydration.",
        "Wash hands frequently and thoroughly to prevent spreading the infection."
    ],
    'Dehydration': [
        "Immediately drink water and electrolyte-rich fluids.",
        "Rest in a cool, shaded area.",
        "Avoid strenuous activity until fully rehydrated."
    ],
    'Acid Reflux': [
        "Avoid lying down immediately after eating (wait 2-3 hours).",
        "Eat smaller, more frequent meals.",
        "Avoid trigger foods like fatty, spicy, acidic, or peppermint items."
    ]
};


// --- DATA: Medicine Details with Warnings (Updated - Adding more detail to warnings for better cross-referencing) ---
const medicineMap = {
  // Existing Medicines
  'Paracetamol': { dosage: '500mg twice a day', desc: 'Relieves fever and pain.', warnings: [{ type: 'Contraindication', message: 'Avoid if you have severe liver disease.', keyword: 'SEVERE LIVER DISEASE' }] },
  'Oseltamivir': { dosage: '75mg twice a day', desc: 'Antiviral for flu.', warnings: [] },
  'Cetirizine': { dosage: '10mg once a day', desc: 'Relieves allergy and congestion.', warnings: [{ type: 'Interaction', message: 'Do not take with alcohol due to increased drowsiness.' }] },
  'Chloroquine': { dosage: '500mg daily', desc: 'Antimalarial drug.', warnings: [{ type: 'Interaction', message: 'Consult a doctor if taking cardiac medication.' }] },
  'Amoxicillin': { dosage: '500mg thrice a day', desc: 'Antibiotic for bacterial infection.', warnings: [{ type: 'Contraindication', message: 'Do not take if allergic to penicillin.', keyword: 'PENICILLIN ALLERGY' }] },
  'Ibuprofen': { dosage: '400mg as needed', desc: 'Pain reliever for headache.', warnings: [{ type: 'Contraindication', message: 'Avoid if you have stomach ulcers or severe kidney issues.', keyword: 'STOMACH ULCERS|SEVERE KIDNEY' }] },
  'Iron Tablets': { dosage: '1 tablet daily', desc: 'Replenishes iron levels.', warnings: [{ type: 'Interaction', message: 'Do not take with milk or antacids as absorption is reduced.' }] },
  
  // NEW MEDICINES
  'Azithromycin': { dosage: '500mg day 1, then 250mg daily', desc: 'Macrolide antibiotic for respiratory infections.', warnings: [{ type: 'Interaction', message: 'May prolong QT interval. Use caution with heart meds.' }] },
  'Ceftriaxone': { dosage: '1-2g daily injection', desc: 'Antibiotic often used for severe infections like meningitis.', warnings: [{ type: 'Contraindication', message: 'Not for neonates with hyperbilirubinemia.' }] },
  'B12 Supplement': { dosage: '1000mcg daily', desc: 'Vitamin B12 supplement.', warnings: [] },
  'Methotrexate': { dosage: '7.5mg once a week', desc: 'Immunosuppressant for autoimmune diseases.', warnings: [{ type: 'Interaction', message: 'Avoid NSAIDs and alcohol due to liver risk.', keyword: 'LIVER DISEASE' }] },
  'Doxycycline': { dosage: '100mg twice a day', desc: 'Tetracycline antibiotic for conditions like Lyme disease.', warnings: [{ type: 'Contraindication', message: 'Avoid sun exposure. Not for pregnant women.', keyword: 'PREGNANCY' }] },
  'Mebeverine': { dosage: '135mg three times a day', desc: 'Antispasmodic for Irritable Bowel Syndrome.', warnings: [] },
  'Furosemide': { dosage: '20-80mg daily', desc: 'Diuretic for fluid retention (e.g., in heart failure).', warnings: [{ type: 'Interaction', message: 'Monitor potassium levels frequently.' }] },
  'Lisinopril': { dosage: '5-40mg daily', desc: 'ACE inhibitor for hypertension and heart failure.', warnings: [{ type: 'Contraindication', message: 'Do not use during pregnancy.', keyword: 'PREGNANCY' }] },
  'Levothyroxine': { dosage: 'Start 25-50 mcg daily', desc: 'Thyroid hormone replacement for hypothyroidism.', warnings: [{ type: 'Interaction', message: 'Avoid iron/calcium supplements within 4 hours.' }] },
  'Metformin': { dosage: '500mg twice daily', desc: 'Oral medication for Diabetes.', warnings: [{ type: 'Contraindication', message: 'Avoid if severe kidney problems exist.', keyword: 'SEVERE KIDNEY' }] },
  'Omeprazole': { dosage: '20mg daily', desc: 'Proton pump inhibitor for acid reflux.', warnings: [{ type: 'Interaction', message: 'Can reduce absorption of certain antifungal drugs.' }] },
  'Tamsulosin': { dosage: '0.4mg daily', desc: 'Alpha-blocker for symptoms of enlarged prostate.', warnings: [{ type: 'Interaction', message: 'May cause dizziness; caution when standing up.' }] },
  'Surgical Referral': { dosage: 'N/A', desc: 'Immediate referral to a surgeon is required.', warnings: [] },
};


// Utility function to get full medicine details by name
const getMedicineDetails = (name) => ({ name, ...medicineMap[name] });


// --- NEW CRITICAL CHECK FUNCTION ---
/**
 * Checks the medicine against the user's known conditions for critical contraindications.
 * @param {object} medicine - The medicine details object.
 * @param {string[]} userConditions - Array of known conditions/allergies (normalized to uppercase).
 * @returns {object|null} A critical warning object if a match is found, otherwise null.
 */
function checkCriticalWarnings(medicine, userConditions) {
    if (!medicine.warnings || userConditions.length === 0) return null;

    const normalizedConditions = userConditions.map(c => c.toUpperCase());

    for (const warning of medicine.warnings) {
        if (warning.type === 'Contraindication' && warning.keyword) {
            // Check if any part of the warning keyword matches any user condition
            const keywords = warning.keyword.split('|');
            for (const keyword of keywords) {
                if (normalizedConditions.some(userC => userC.includes(keyword))) {
                    return {
                        medicineName: medicine.name,
                        contraindication: warning.message,
                        userCondition: normalizedConditions.find(userC => userC.includes(keyword))
                    };
                }
            }
        }
    }
    return null;
}
// --- END NEW CRITICAL CHECK FUNCTION ---


// (Previous helper functions: generateSymptomList, renderSuggestedSymptoms, filterSymptoms, filterSymptomsByCategory, applyDemographicWeighting - UNCHANGED)


function generateSymptomList(container, symptomKey, isSuggested = false) {
    const symptomName = symptomKey.charAt(0).toUpperCase() + symptomKey.slice(1);
    
    const itemDiv = document.createElement('div');
    const category = symptomCategoryMap[symptomKey] || 'other'; // Get category
    itemDiv.className = isSuggested ? 'symptom-item suggested-item' : 'symptom-item';
    // Add data attribute for filtering
    itemDiv.setAttribute('data-category', category);

    const checkboxLabel = document.createElement('label');
    const isChecked = document.querySelector(`input[name="symptom"][value="${symptomKey}"]:checked`);
    const checkedAttr = isChecked ? 'checked' : '';
    
    checkboxLabel.innerHTML = `<input type="checkbox" name="symptom" value="${symptomKey}" ${checkedAttr}> ${symptomName}`;
    itemDiv.appendChild(checkboxLabel);
    
    // Severity Triage Radios
    const severityDiv = document.createElement('div');
    severityDiv.className = 'severity-options';
    // Check if severity input already exists (if item was moved from suggestion to main)
    const severityValue = document.querySelector(`input[name="severity_${symptomKey}"]:checked`)?.value || '1';

    severityDiv.innerHTML = `
        <label><input type="radio" name="severity_${symptomKey}" value="1" ${severityValue == '1' ? 'checked' : ''}> Mild</label>
        <label><input type="radio" name="severity_${symptomKey}" value="2" ${severityValue == '2' ? 'checked' : ''}> Moderate</label>
        <label><input type="radio" name="severity_${symptomKey}" value="3" ${severityValue == '3' ? 'checked' : ''}> Severe</label>
    `;
    itemDiv.appendChild(severityDiv);

    container.appendChild(itemDiv);
}

function renderSuggestedSymptoms() {
    const checkedSymptoms = new Set(Array.from(document.querySelectorAll('input[name="symptom"]:checked')).map(cb => cb.value));
    
    let potentialDiseases = new Set();
    checkedSymptoms.forEach(symptom => {
        (symptomsData[symptom] || []).forEach(disease => potentialDiseases.add(disease));
    });
    
    let suggestedSymptoms = new Set();
    
    // Reverse lookup: Find symptoms associated with the potential diseases
    Object.keys(symptomsData).forEach(symptom => {
        (symptomsData[symptom] || []).forEach(disease => {
            if (potentialDiseases.has(disease)) {
                // Only suggest symptoms that haven't been checked yet
                if (!checkedSymptoms.has(symptom)) {
                    suggestedSymptoms.add(symptom);
                }
            }
        });
    });

    const suggestionsContainer = document.getElementById('suggestedSymptomsOptions');
    suggestionsContainer.innerHTML = '';
    
    if (suggestedSymptoms.size > 0) {
        let title = document.getElementById('suggestionsTitle');
        if (!title) {
            title = document.createElement('h3');
            title.id = 'suggestionsTitle';
            title.textContent = "💡 Based on your choices, consider adding these related symptoms:";
            suggestionsContainer.before(title);
        }

        suggestedSymptoms.forEach(symptom => {
            generateSymptomList(suggestionsContainer, symptom, true);
        });
    } else {
        const title = document.getElementById('suggestionsTitle');
        if (title) title.remove();
    }
    // Re-apply category filter after suggestions are rendered (to ensure they are visible/hidden correctly)
    const activeCategory = document.querySelector('.filter-btn.active-filter')?.getAttribute('data-category') || 'all';
    filterSymptomsByCategory(activeCategory);
}

function filterSymptoms() {
    const filterInput = document.getElementById('symptomFilter');
    const filterText = filterInput ? filterInput.value.toLowerCase().trim() : '';
    const activeCategory = document.querySelector('.filter-btn.active-filter')?.getAttribute('data-category') || 'all';
    
    // Select all symptom items from both main and suggested containers
    const symptomItems = document.querySelectorAll('.symptom-options .symptom-item, #suggestedSymptomsOptions .symptom-item');

    symptomItems.forEach(item => {
        const symptomName = item.querySelector('label').textContent.toLowerCase().trim();
        const itemCategory = item.getAttribute('data-category');
        
        const categoryMatch = (activeCategory === 'all' || itemCategory === activeCategory);
        const textMatch = (symptomName.includes(filterText) || filterText === '');
        
        // Hide/Show based on filter match AND category match
        if (categoryMatch && textMatch) {
            item.style.display = 'flex'; 
        } else {
            item.style.display = 'none'; 
        }
    });
}

function filterSymptomsByCategory(category) {
    const symptomItems = document.querySelectorAll('.symptom-options .symptom-item, #suggestedSymptomsOptions .symptom-item');
    const filterInput = document.getElementById('symptomFilter');
    const filterText = filterInput ? filterInput.value.toLowerCase().trim() : '';

    symptomItems.forEach(item => {
        const itemCategory = item.getAttribute('data-category');
        const symptomName = item.querySelector('label').textContent.toLowerCase().trim();
        
        const categoryMatch = (category === 'all' || itemCategory === category);
        const textMatch = (symptomName.includes(filterText) || filterText === '');
        
        // Only show if it matches the category AND passes the text filter
        if (categoryMatch && textMatch) {
            item.style.display = 'flex';
        } else {
            item.style.display = 'none';
        }
    });
}


function applyDemographicWeighting(diseaseCount, ageGroup, gender) {
    // Factors applied as a multiplier (1.5 = 50% increase, 0.25 = 75% decrease)
    const demographicFactors = {
        // High likelihood in Children/Teens
        'Strep Throat': { child: 1.5, teen: 1.2 },
        'Measles': { child: 1.5 },
        'Asthma': { child: 1.3 },
        
        // High likelihood in Seniors
        'Heart Failure': { senior: 1.5, middleAge: 1.2 },
        'Alzheimer\'s Disease': { senior: 2.0 },
        'Parkinson\'s Disease': { senior: 1.5 },
        'Osteoarthritis': { middleAge: 1.2, senior: 1.5 },
        
        // Gender Specific - Female
        'Polycystic Ovary Syndrome': { male: 0.0, female: 2.0, child: 0.0 },
        'Endometriosis': { male: 0.0, female: 2.0, child: 0.0 },
        'Yeast Infection': { male: 0.0, female: 1.5 },
        'Menopause': { male: 0.0, female: 2.0, child: 0.0, teen: 0.0, adult: 0.5 },
        
        // Gender Specific - Male
        'Prostate Enlargement': { female: 0.0, male: 2.5, adult: 0.5, middleAge: 1.5 }, // More common in older males
        'Erectile Dysfunction': { female: 0.0, male: 1.5 },

        // Diseases less likely in specific groups (e.g., adult-onset rare in children)
        'Angina': { child: 0.1, teen: 0.2 },
    };

    for (const disease in diseaseCount) {
        const factors = demographicFactors[disease];
        let multiplier = 1.0;

        if (factors) {
            // Apply age factor
            if (factors[ageGroup] !== undefined) {
                multiplier *= factors[ageGroup];
            }

            // Apply gender factor (Note: Gender factors often override or heavily influence score)
            if (factors[gender] !== undefined) {
                 // For gender, we often want the multiplier to be decisive (e.g., 0.0 for Male on PCOS)
                multiplier *= factors[gender];
            }
        }
        
        // Cap multiplier at 2.5 to prevent absurd scores, and ensure non-negative.
        diseaseCount[disease] = Math.max(0, diseaseCount[disease] * Math.min(2.5, multiplier));
    }
}


// --- 1. Symptom Selection Logic (symptoms.html) ---
document.addEventListener('DOMContentLoaded', () => {
  const symptomForm = document.getElementById('symptomForm');
  const optionsDiv = document.querySelector('.symptom-options');
  
  if(optionsDiv) {
    // Create container for suggested symptoms
    const suggestionsContainer = document.createElement('div');
    suggestionsContainer.id = 'suggestedSymptomsOptions';
    optionsDiv.after(suggestionsContainer);
    
    // Render all initial symptoms
    Object.keys(symptomsData).forEach(symptom => {
        generateSymptomList(optionsDiv, symptom, false);
    });

    // Add event listener for text filtering
    const filterInput = document.getElementById('symptomFilter');
    if (filterInput) {
        filterInput.addEventListener('input', filterSymptoms);
    }
    
    // Add event listeners for category filtering
    document.querySelectorAll('.filter-btn').forEach(button => {
        button.addEventListener('click', (e) => {
            // Update active state
            document.querySelectorAll('.filter-btn').forEach(btn => btn.classList.remove('active-filter'));
            e.target.classList.add('active-filter');
            
            // Apply filter
            filterSymptomsByCategory(e.target.getAttribute('data-category'));
        });
    });


    // Add event listener to ALL symptom containers to render suggestions on change
    const updateSuggestions = (e) => {
        // Only run if a checkbox was clicked OR a radio button changed
        if (e.target.name === 'symptom' || e.target.type === 'radio') {
            renderSuggestedSymptoms();
            filterSymptoms(); // Re-run text filter as suggested symptoms might appear
        }
    };
    
    optionsDiv.addEventListener('change', updateSuggestions);
    suggestionsContainer.addEventListener('change', updateSuggestions);
    
    renderSuggestedSymptoms(); // Initial check/render
  }

  // Submit selected symptoms with severity 
  if(symptomForm){
    symptomForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const selectedSymptoms = [];
      const checkedBoxes = document.querySelectorAll('input[name="symptom"]:checked');
      
      // Get Demographic Data
      const ageGroup = document.getElementById('ageGroup').value;
      const gender = document.getElementById('gender').value;
      const knownConditionsRaw = document.getElementById('knownConditions').value;

      if (!ageGroup || !gender) {
          alert('Please select your Age Group and Gender.');
          return;
      }
      
      // Parse Known Conditions/Allergies
      const knownConditions = knownConditionsRaw.split(',')
          .map(c => c.trim().toUpperCase())
          .filter(c => c.length > 0);


      checkedBoxes.forEach(cb => {
        const symptom = cb.value;
        const severityInput = document.querySelector(`input[name="severity_${symptom}"]:checked`);
        const severity = parseInt(severityInput ? severityInput.value : '1'); 
        
        selectedSymptoms.push({ symptom, severity });
      });

      if(selectedSymptoms.length === 0){
        alert('Please select at least one symptom');
        return;
      }
      
      // Store all relevant data including demographics and conditions
      localStorage.setItem('selectedSymptomsWithSeverity', JSON.stringify(selectedSymptoms));
      localStorage.setItem('demographics', JSON.stringify({ ageGroup, gender, knownConditions }));

      window.location.href = 'disease-result.html';
    });
  }
});


// --- 2. Disease Result Logic (disease-result.html) ---
document.addEventListener('DOMContentLoaded', () => {
  const diseaseListEl = document.getElementById('diseaseList');
  if(diseaseListEl){
    const selectedSymptomsData = JSON.parse(localStorage.getItem('selectedSymptomsWithSeverity')) || [];
    const demographics = JSON.parse(localStorage.getItem('demographics')) || {};
    const diseaseCount = {};
    
    // 1. Initial Weighted Diagnosis Logic (Symptom Weight)
    selectedSymptomsData.forEach(item => {
      const { symptom, severity } = item;
      const diseases = symptomsData[symptom] || [];
      
      diseases.forEach(d => {
          diseaseCount[d] = (diseaseCount[d] || 0) + severity; 
      });
    });

    // 2. Apply Demographic Weighting (Age/Gender Factor)
    if (demographics.ageGroup && demographics.gender) {
        applyDemographicWeighting(diseaseCount, demographics.ageGroup, demographics.gender);
    }
    
    // Filter out diseases that scored 0 after weighting (e.g., Male with PCOS)
    for (const disease in diseaseCount) {
        if (diseaseCount[disease] <= 0) {
            delete diseaseCount[disease];
        }
    }


    // 3. Sort diseases by highest weighted score
    const sortedDiseaseEntries = Object.entries(diseaseCount)
      .sort((a,b) => b[1] - a[1]);
      
    const sortedDiseases = sortedDiseaseEntries.map(entry => entry[0]);
    const topScore = sortedDiseaseEntries.length > 0 ? sortedDiseaseEntries[0][1] : 0;
    
    // Check for ties in the top score
    const topDiseaseNames = sortedDiseaseEntries.filter(entry => entry[1] === topScore).map(entry => entry[0]);
    
    if(sortedDiseases.length === 0){
      // Case: No diseases found
      diseaseListEl.innerHTML = `
        <li class="medicine-card" style="border-left-color: var(--color-danger); text-align: center;">
          <p>No diseases found for selected symptoms.</p>
          <a href="https://www.google.com/search?q=online+doctor+consultation" target="_blank" class="btn" style="margin-top: 10px;">
            Can't Analyse - Consult to an Online Doctor
          </a>
        </li>`;
    } else {
      // Store the most likely disease name for use on the next page (even if there are ties, we use the first one)
      const topDisease = sortedDiseaseEntries.length > 0 ? sortedDiseaseEntries[0][0] : null;
      localStorage.setItem('topDiseaseForHomeCare', topDisease);


      // 1. Display Top Disease(s) and others
      sortedDiseases.forEach(disease => {
        // Round score to two decimal places for display
        const score = diseaseCount[disease].toFixed(2); 
        const li = document.createElement('li');
        li.textContent = disease + ` (Likelihood Score: ${score})`; 
        li.className = 'medicine-card'; // Use existing card style
        li.style.cursor = 'pointer';
        li.addEventListener('click', () => {
          localStorage.setItem('selectedDisease', disease);
          window.location.href = 'medicine-result.html';
        });
        diseaseListEl.appendChild(li);
      });
      
      // 2. Display Tie Warning (if more than one disease has the top score)
      if (topDiseaseNames.length > 1) {
          const warningLi = document.createElement('li');
          warningLi.className = 'medicine-card';
          warningLi.style.borderLeftColor = 'var(--color-warning)';
          warningLi.style.backgroundColor = '#FFFBE6';
          warningLi.innerHTML = `
            <strong>Multiple Top Possibilities Detected:</strong> 
            Since multiple diseases (${topDiseaseNames.join(', ')}) share the highest likelihood score, 
            it is crucial to take the final diagnosis and prescription from a qualified doctor for more accurate results.
            <a href="https://www.google.com/search?q=online+doctor+consultation" target="_blank" class="btn" style="margin-top: 10px;">
              Consult to an Online Doctor
            </a>
          `;
          // Prepend the warning to ensure it's prominently displayed at the top
          diseaseListEl.insertBefore(warningLi, diseaseListEl.firstChild);
      }
    }
  }
});


// --- 3. Medicine Result Logic (medicine-result.html) ---
document.addEventListener('DOMContentLoaded', () => {
  const medicineListEl = document.getElementById('medicineList');
  const selectedDiseaseNameEl = document.getElementById('selectedDiseaseName');
  const homeCareContainerEl = document.getElementById('homeCareAdviceContainer'); 

  if(medicineListEl){
    const disease = localStorage.getItem('selectedDisease');
    if (selectedDiseaseNameEl) selectedDiseaseNameEl.textContent = disease || "Selected Disease";
    
    // 1. Display Home Care Advice (Existing Logic)
    const adviceList = homeCareAdvice[disease];
    if (homeCareContainerEl && adviceList && adviceList.length > 0) {
        let adviceHTML = '<h3>🏠 Recommended Home Care & Lifestyle Adjustments:</h3>';
        adviceHTML += '<ul style="list-style-type: disc; margin-left: 20px; padding-left: 10px;">';
        adviceList.forEach(advice => {
            adviceHTML += `<li style="margin-bottom: 5px;">${advice}</li>`;
        });
        adviceHTML += '</ul>';
        
        homeCareContainerEl.innerHTML = `
            <div class="detail-card" style="border-left: 6px solid var(--color-success); margin-bottom: 2rem; background-color: #E8F5E9;">
                ${adviceHTML}
            </div>
        `;
    } else if (homeCareContainerEl) {
        homeCareContainerEl.innerHTML = '';
    }

    // 2. Display Medicine Recommendations (Existing Logic)
    const medicineNames = diseaseMedicineNames[disease] || [];
    
    if (medicineNames.length === 0 || (medicineNames.length === 1 && medicineNames[0] === 'Surgical Referral')) {
         // Case: No specific medicine recommendations found or only immediate referral is the result
         medicineListEl.innerHTML = `
            <li class="medicine-card" style="border-left-color: var(--color-danger); text-align: center;">
                <p>No specific medical prescription found for this condition, or immediate referral is needed.</p>
                <a href="https://www.google.com/search?q=online+doctor+consultation" target="_blank" class="btn" style="margin-top: 10px;">
                    Can't Analyse - Consult to an Online Doctor
                </a>
            </li>`;
    } else {
        medicineNames.forEach(name => {
          const li = document.createElement('li');
          li.textContent = name;
          li.className = 'medicine-card';
          li.addEventListener('click', () => {
            const medicineDetails = getMedicineDetails(name);
            localStorage.setItem('selectedMedicine', JSON.stringify(medicineDetails));
            window.location.href = 'medicine-details.html';
          });
          medicineListEl.appendChild(li);
        });
    }
  }
});


// --- 4. Medicine Details Logic (medicine-details.html) ---
document.addEventListener('DOMContentLoaded', () => {
  const medNameEl = document.getElementById('medicineName');
  const medDescEl = document.getElementById('medicineDesc');
  const medDosageEl = document.getElementById('medicineDosage');
  const interactionInfoEl = document.getElementById('interactionInfo'); 
  
  // Get User's Known Conditions for Safety Check
  const demographics = JSON.parse(localStorage.getItem('demographics')) || {};
  const userConditions = demographics.knownConditions || [];

  if(medNameEl && medDescEl && medDosageEl){
    const medicine = JSON.parse(localStorage.getItem('selectedMedicine'));
    
    // --- CRITICAL SAFETY CHECK START ---
    const criticalWarning = checkCriticalWarnings(medicine, userConditions);
    
    if (criticalWarning) {
        // Display a prominent, overriding safety warning
        const criticalHTML = `
            <div class="detail-card" style="border-left: 8px solid var(--color-danger); background-color: #FFEBEE; margin-bottom: 2rem; text-align: center; padding: 1.5rem;">
                <h3 style="color: var(--color-danger); margin-bottom: 10px;">🚨 CRITICAL SAFETY WARNING! DO NOT TAKE THIS MEDICINE.</h3>
                <p style="font-size: 1.1rem; font-weight: 500;">
                    Your known condition, <strong>${criticalWarning.userCondition}</strong>, 
                    is a contraindication for **${criticalWarning.medicineName}**.
                </p>
                <p style="margin-top: 10px;">
                    Reason: ${criticalWarning.contraindication}
                </p>
                <a href="https://www.google.com/search?q=urgent+online+doctor+consultation" target="_blank" class="btn" style="margin-top: 15px; background-color: var(--color-danger);">
                    Consult a Doctor Immediately
                </a>
            </div>
        `;
        document.querySelector('section.form-section').innerHTML = criticalHTML; 
        return; // Stop rendering rest of the page if critical warning is present
    }
    // --- CRITICAL SAFETY CHECK END ---
    

    if(medicine){
      medNameEl.textContent = medicine.name;
      medDescEl.textContent = medicine.desc;
      medDosageEl.textContent = medicine.dosage;
      
      // Display standard Warnings (Drug Interaction Simulation)
      if (interactionInfoEl && medicine.warnings && medicine.warnings.length > 0) {
        let warningsHTML = '<h4>⚠️ Important Safety Information:</h4>';
        medicine.warnings.forEach(w => {
            warningsHTML += `<div class="interaction-warning">
                <strong>${w.type}:</strong> ${w.message}
            </div>`;
        });
        interactionInfoEl.innerHTML = warningsHTML;
      } else if (interactionInfoEl) {
          interactionInfoEl.innerHTML = '<p>No specific drug interactions or contraindications noted in our database for this medicine.</p>';
      }
    }
  }
});