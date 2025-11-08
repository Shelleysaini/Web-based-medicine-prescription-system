document.addEventListener('DOMContentLoaded', () => {
  // Symptom form submission
  const form = document.getElementById('symptomForm');
  if(form){
    form.addEventListener('submit', (e)=>{
      e.preventDefault();
      const symptom = document.getElementById('symptom').value.toLowerCase();
      localStorage.setItem('symptom', symptom);
      window.location.href = 'disease-result.html';
    });
  }

  // Display disease results
  const diseaseListEl = document.getElementById('diseaseList');
  if(diseaseListEl){
    const symptom = localStorage.getItem('symptom');
    const diseases = symptomsData[symptom] || ['No matching disease found'];
    diseases.forEach(d => {
      const li = document.createElement('li');
      li.textContent = d;
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        localStorage.setItem('disease', d);
        window.location.href = 'medicine-result.html';
      });
      diseaseListEl.appendChild(li);
    });
  }

  // Display medicine results
  const medicineListEl = document.getElementById('medicineList');
  if(medicineListEl){
    const disease = localStorage.getItem('disease');
    const medicines = medicineData[disease] || [];
    medicines.forEach(m => {
      const li = document.createElement('li');
      li.textContent = m.name;
      li.style.cursor = 'pointer';
      li.addEventListener('click', () => {
        localStorage.setItem('medicine', JSON.stringify(m));
        window.location.href = 'medicine-details.html';
      });
      medicineListEl.appendChild(li);
    });
  }

  // Display medicine details
  const medNameEl = document.getElementById('medicineName');
  const medDescEl = document.getElementById('medicineDesc');
  const medDosageEl = document.getElementById('medicineDosage');
  if(medNameEl && medDescEl && medDosageEl){
    const medicine = JSON.parse(localStorage.getItem('medicine'));
    if(medicine){
      medNameEl.textContent = medicine.name;
      medDescEl.textContent = medicine.desc;
      medDosageEl.textContent = medicine.dosage;
    }
  }
});
