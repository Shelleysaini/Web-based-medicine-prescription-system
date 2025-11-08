// Disease Result Page
if (document.getElementById('diseaseList')) {
    const selectedSymptoms = JSON.parse(localStorage.getItem('selectedSymptoms')) || [];
    const diseasesSet = new Set();
    selectedSymptoms.forEach(symptom => {
        const diseases = symptomDiseaseMap[symptom] || [];
        diseases.forEach(d => diseasesSet.add(d));
    });
    const diseaseList = document.getElementById('diseaseList');
    diseasesSet.forEach(disease => {
        const li = document.createElement('li');
        li.textContent = disease;
        diseaseList.appendChild(li);
    });
    localStorage.setItem('selectedDiseases', JSON.stringify(Array.from(diseasesSet)));
}

// Medicine Result Page
if (document.getElementById('medicineList')) {
    const selectedDiseases = JSON.parse(localStorage.getItem('selectedDiseases')) || [];
    const medicinesSet = new Set();
    selectedDiseases.forEach(disease => {
        const meds = diseaseMedicineMap[disease] || [];
        meds.forEach(m => medicinesSet.add(m));
    });
    const medicineList = document.getElementById('medicineList');
    medicinesSet.forEach(medicine => {
        const li = document.createElement('li');
        li.textContent = medicine;
        medicineList.appendChild(li);
    });
    localStorage.setItem('selectedMedicines', JSON.stringify(Array.from(medicinesSet)));
}

// Medicine Details Page
if (document.getElementById('medicineInfo')) {
    const selectedMedicines = JSON.parse(localStorage.getItem('selectedMedicines')) || [];
    const medDiv = document.getElementById('medicineInfo');
    selectedMedicines.forEach(med => {
        const div = document.createElement('div');
        div.innerHTML = `<h3>${med}</h3><p>Dosage and instructions for ${med}.</p>`;
        div.style.background = 'white';
        div.style.margin = '0.5rem 0';
        div.style.padding = '1rem';
        div.style.borderRadius = '5px';
        div.style.boxShadow = '0 2px 4px rgba(0,0,0,0.1)';
        medDiv.appendChild(div);
    });
}
